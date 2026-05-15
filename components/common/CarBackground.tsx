'use client';

// Top-down car grid — cars drive along a grid of roads in the hero background
import { useState, useEffect, useMemo, useRef } from 'react';

interface Car {
  id: number;
  axis: 'h' | 'v';
  pos: number;
  t: number;
  speed: number;
  dir: 1 | -1;
  ev: boolean;
}

interface CarBackgroundProps {
  enabled?: boolean;
}

export default function CarBackground({ enabled = true }: CarBackgroundProps) {
  const [cars, setCars] = useState<Car[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const lanes = useMemo(() => {
    // horizontal lanes at these % heights, vertical lanes at these % widths
    const h = [12, 26, 42, 58, 74, 88];
    const v = [8, 20, 34, 48, 62, 76, 92];
    return { h, v };
  }, []);

  useEffect(() => {
    if (!enabled) {
      setCars([]);
      return;
    }
    // Create a pool of cars — each bound to a single lane going one direction
    const pool: Car[] = [];
    let id = 0;
    // horizontal cars
    lanes.h.forEach((y, li) => {
      const count = 2 + (li % 2);
      for (let i = 0; i < count; i++) {
        pool.push({
          id: id++,
          axis: 'h',
          pos: y,
          t: Math.random(),
          speed: 0.00015 + Math.random() * 0.00025,
          dir: li % 2 === 0 ? 1 : -1,
          ev: Math.random() > 0.4,
        });
      }
    });
    lanes.v.forEach((x, li) => {
      const count = 1 + (li % 2);
      for (let i = 0; i < count; i++) {
        pool.push({
          id: id++,
          axis: 'v',
          pos: x,
          t: Math.random(),
          speed: 0.00012 + Math.random() * 0.00022,
          dir: li % 2 === 0 ? -1 : 1,
          ev: Math.random() > 0.4,
        });
      }
    });
    setCars(pool);

    let raf: number;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setCars((prev) =>
        prev.map((c) => {
          let nt = c.t + c.speed * c.dir * dt;
          if (nt > 1.08) nt -= 1.16;
          if (nt < -0.08) nt += 1.16;
          return { ...c, t: nt };
        })
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enabled, lanes]);

  if (!enabled) return null;

  return (
    <div className="car-bg" ref={containerRef}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* horizontal roads */}
        {lanes.h.map((y, i) => (
          <line
            key={'h' + i}
            x1="0"
            x2="100"
            y1={y}
            y2={y}
            className={i % 2 ? 'road-line' : 'road-line thick'}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {/* vertical roads */}
        {lanes.v.map((x, i) => (
          <line
            key={'v' + i}
            y1="0"
            y2="100"
            x1={x}
            x2={x}
            className={i % 2 ? 'road-line' : 'road-line thick'}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {/* dashed center lines on some */}
        {[lanes.h[1], lanes.h[3], lanes.h[4]].map((y, i) => (
          <line
            key={'hd' + i}
            x1="0"
            x2="100"
            y1={y}
            y2={y}
            stroke="rgba(120, 220, 160, 0.1)"
            strokeWidth="1"
            strokeDasharray="0.8 1.2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {cars.map((c) => {
        const left = c.axis === 'h' ? `${c.t * 100}%` : `${c.pos}%`;
        const top = c.axis === 'v' ? `${c.t * 100}%` : `${c.pos}%`;
        const rot = c.axis === 'h' ? (c.dir > 0 ? 0 : 180) : c.dir > 0 ? 90 : -90;
        return (
          <div
            key={c.id}
            className={'car ' + (c.ev ? 'ev' : '')}
            style={{
              left,
              top,
              transform: `translate(-50%, -50%) rotate(${rot}deg)`,
            }}
          />
        );
      })}
    </div>
  );
}
