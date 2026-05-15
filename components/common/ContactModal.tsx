'use client';

import { useEffect, useRef, useState } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface Props {
  onClose: () => void;
}

export function ContactModal({ onClose }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    setStatus(res.ok ? 'success' : 'error');
  }

  return (
    <div
      ref={backdropRef}
      className="modal-backdrop"
      onClick={(e) => { if (e.target === backdropRef.current) onClose(); }}
    >
      <div className="modal-card" role="dialog" aria-modal="true" aria-label="문의하기">
        <div className="modal-head">
          <div className="modal-label">INQUIRY</div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="닫기">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
            </svg>
          </button>
        </div>

        {status === 'success' ? (
          <div className="modal-success">
            <div className="modal-success-icon">✓</div>
            <p className="modal-success-msg">문의가 전송되었습니다.<br />담당자가 확인 후 회신드리겠습니다.</p>
            <button type="button" className="modal-success-close" onClick={onClose}>닫기</button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            <label className="modal-field">
              <span className="modal-field-label">이름</span>
              <input className="modal-input" type="text" name="name" placeholder="홍길동" required />
            </label>
            <label className="modal-field">
              <span className="modal-field-label">이메일</span>
              <input className="modal-input" type="email" name="email" placeholder="your@email.com" required />
            </label>
            <label className="modal-field">
              <span className="modal-field-label">문의 내용</span>
              <textarea className="modal-textarea" name="message" placeholder="문의하실 내용을 입력해 주세요." rows={5} required />
            </label>

            {status === 'error' && (
              <p className="modal-error">전송에 실패했습니다. 잠시 후 다시 시도해 주세요.</p>
            )}

            <button type="submit" className="modal-submit" disabled={status === 'loading'}>
              {status === 'loading' ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" strokeDasharray="40" strokeDashoffset="10">
                      <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.8s" repeatCount="indefinite" />
                    </circle>
                  </svg>
                  전송 중...
                </>
              ) : (
                <>
                  <span>전송하기</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                  </svg>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
