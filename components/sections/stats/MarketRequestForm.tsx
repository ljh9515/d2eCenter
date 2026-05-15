'use client';

import { useState } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function MarketRequestForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [dataType, setDataType] = useState('ev-efficiency');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const data = {
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      company: (form.elements.namedItem('company') as HTMLInputElement).value,
      dataType: (form.elements.namedItem('dataType') as HTMLSelectElement).value,
      otherDetail: dataType === 'other'
        ? (form.elements.namedItem('otherDetail') as HTMLTextAreaElement).value
        : undefined,
    };

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    setStatus(res.ok ? 'success' : 'error');
  }

  if (status === 'success') {
    return (
      <div className="mr-result">
        <div className="mr-result-icon">✓</div>
        <p className="mr-result-msg">요청이 전송되었습니다.<br />담당자가 확인 후 회신드리겠습니다.</p>
      </div>
    );
  }

  return (
    <form className="market-request-form" onSubmit={handleSubmit}>
      <label className="mr-field">
        <span className="mr-label">Email</span>
        <input
          className="mr-input"
          type="email"
          name="email"
          placeholder="enterprise@company.com"
          autoComplete="email"
          required
        />
      </label>

      <label className="mr-field">
        <span className="mr-label">Company Name</span>
        <input
          className="mr-input"
          type="text"
          name="company"
          placeholder="Your Company"
          autoComplete="organization"
          required
        />
      </label>

      <label className="mr-field">
        <span className="mr-label">Data Type</span>
        <select
          className="mr-select"
          name="dataType"
          value={dataType}
          onChange={(e) => setDataType(e.target.value)}
        >
          <option value="ev-efficiency">EV Efficiency Data</option>
          <option value="routing-patterns">Routing Patterns</option>
          <option value="charging-infra">Charging Infrastructure</option>
          <option value="battery-health">Battery Health Insights</option>
          <option value="other">기타</option>
        </select>
      </label>

      {dataType === 'other' && (
        <label className="mr-field">
          <span className="mr-label">상세 내용</span>
          <textarea
            className="mr-input mr-textarea"
            name="otherDetail"
            placeholder="필요하신 데이터에 대해 자유롭게 적어주세요."
            rows={4}
          />
        </label>
      )}

      {status === 'error' && (
        <p className="mr-error">전송에 실패했습니다. 잠시 후 다시 시도해 주세요.</p>
      )}

      <button type="submit" className="mr-submit" disabled={status === 'loading'}>
        <span className="mr-submit-icon" aria-hidden="true">
          {status === 'loading' ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" strokeDasharray="40" strokeDashoffset="10">
                <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.8s" repeatCount="indefinite" />
              </circle>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 11.5 L21 3 L14 21 L11 13 L3 11.5 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          )}
        </span>
        {status === 'loading' ? 'Sending...' : 'Submit Request'}
      </button>
    </form>
  );
}
