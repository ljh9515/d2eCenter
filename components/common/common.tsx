'use client';

// Rolling digit counter + shared helpers
import { useState, useEffect, useRef, RefObject } from 'react';

export function useAnimatedNumber(
  target: number,
  duration = 2000,
  startOnMount = true
): number {
  const [value, setValue] = useState<number>(startOnMount ? 0 : target);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!startOnMount) {
      setValue(target);
      return;
    }
    if (startedRef.current) {
      setValue(target);
      return;
    }
    startedRef.current = true;

    let raf: number;
    const start = performance.now();
    const from = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(from + (target - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, startOnMount]);

  return value;
}

export function useInView(
  ref: RefObject<Element>,
  options: IntersectionObserverInit = {}
): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25, ...options }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return inView;
}

export function useLiveTick(
  initial: number,
  increment: number | (() => number),
  intervalMs = 1500
): number {
  const [v, setV] = useState(initial);
  useEffect(() => {
    const id = setInterval(() => {
      const inc = typeof increment === 'function' ? increment() : increment;
      setV((old) => old + inc);
    }, intervalMs);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return v;
}

// Formats numbers like Korean: 12,345,678
export function fmt(n: number | null | undefined, decimals = 0): string {
  if (n == null || isNaN(n)) return '0';
  const rounded = decimals > 0 ? n.toFixed(decimals) : Math.round(n);
  const [int, dec] = String(rounded).split('.');
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return dec ? `${withCommas}.${dec}` : withCommas;
}

interface RollingNumberProps {
  value: number;
  decimals?: number;
}

// Rolling digit component — animates each digit wheel
export function RollingNumber({ value, decimals = 0 }: RollingNumberProps) {
  const str = fmt(value, decimals);
  const chars = str.split('');

  return (
    <span className="rolling">
      {chars.map((ch, i) => {
        if (/\d/.test(ch)) {
          const n = parseInt(ch, 10);
          return (
            <span className="digit" key={i} style={{ width: '0.62em', height: '1em' }}>
              <span
                className="digit-inner"
                style={{ transform: `translateY(-${n * 10}%)` }}
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        }
        return <span key={i}>{ch}</span>;
      })}
    </span>
  );
}

interface AnimatedCounterProps {
  target?: number;
  /** Alias for `target` — supports legacy callers that pass `value`. */
  value?: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
}

// Animated number that eases from 0 to target when in view, then rolls
export function AnimatedCounter({
  target,
  value,
  duration = 2200,
  decimals = 0,
  suffix = '',
}: AnimatedCounterProps) {
  const finalTarget = target ?? value ?? 0;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(finalTarget * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, finalTarget, duration]);

  return (
    <span ref={ref}>
      <RollingNumber value={val} decimals={decimals} />
      {suffix}
    </span>
  );
}
