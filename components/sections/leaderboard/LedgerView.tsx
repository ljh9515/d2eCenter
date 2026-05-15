"use client";

export function LedgerView() {
  const txs = [
    { h: "0x9a4c..21", amt: "+0.214", km: "23.4", ts: "14:02:11" },
    { h: "0x2bf8..7d", amt: "+0.118", km: "12.9", ts: "14:01:58" },
    { h: "0xc017..ee", amt: "+0.342", km: "37.6", ts: "14:01:30" },
    { h: "0x55a2..03", amt: "+0.087", km: "9.6",  ts: "14:01:11" },
    { h: "0xfe93..b2", amt: "+0.265", km: "29.1", ts: "14:00:42" },
    { h: "0x18d1..a4", amt: "+0.156", km: "17.0", ts: "14:00:19" },
    { h: "0x77be..cf", amt: "+0.401", km: "44.0", ts: "13:59:51" },
    { h: "0xa3c5..40", amt: "+0.092", km: "10.1", ts: "13:59:23" },
  ];

  return (
    <section id="ledger" className="snap-section ledger-section" data-screen-label="05 Ledger">
      <div className="section-header" style={{ textAlign: "center", margin: "0 auto 80px" }}>
        <div className="section-label" style={{ display: "flex", justifyContent: "center" }}>
          06 / TRANSACTION LEDGER
        </div>
        <h2 className="section-title" style={{ textAlign: "center" }}>트랜잭션 원장</h2>
        <p className="section-hook" style={{ textAlign: "center" }}>
          모든 주행 보상과 분배 내역은 블록체인에 기록되어 누구나 검증할 수 있습니다.
          <br />비정상 거래는 자동 플래그됩니다.
        </p>
      </div>

      <div className="view-content">
        <div className="ledger-visual-full">
          <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" width="100%"
            style={{ maxWidth: "100%", display: "block", margin: "0 auto" }}>
            <defs>
              <pattern id="bf-grid-ledger" width="48" height="36" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 36" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="800" height="500" fill="url(#bf-grid-ledger)" />
            <text x="40" y="45" fontFamily="JetBrains Mono" fontSize="14" fill="rgba(255,255,255,0.4)" letterSpacing="2">
              PUBLIC LEDGER · LAST 8 TX
            </text>
            <text x="760" y="45" textAnchor="end" fontFamily="JetBrains Mono" fontSize="14" fill="oklch(0.84 0.19 150)">
              ● VERIFIED
            </text>

            {txs.map((tx, i) => {
              const y = 90 + i * 48;
              return (
                <g key={i}>
                  <line x1="40" y1={y + 30} x2="760" y2={y + 30} stroke="rgba(255,255,255,0.06)" />
                  <text x="40" y={y + 18} fontFamily="JetBrains Mono" fontSize="15" fill="rgba(255,255,255,0.7)">{tx.h}</text>
                  <text x="280" y={y + 18} fontFamily="JetBrains Mono" fontSize="15" fill="rgba(255,255,255,0.45)">{tx.km} km</text>
                  <text x="470" y={y + 18} fontFamily="Space Grotesk" fontSize="17" fill="oklch(0.84 0.19 150)" fontWeight="500">{tx.amt} AMO</text>
                  <text x="630" y={y + 18} fontFamily="JetBrains Mono" fontSize="14" fill="rgba(255,255,255,0.4)">{tx.ts}</text>
                  <circle cx="745" cy={y + 14} r="4" fill="oklch(0.84 0.19 150)" />
                </g>
              );
            })}

            <text x="40" y="480" fontFamily="JetBrains Mono" fontSize="12" fill="rgba(255,255,255,0.35)">BLOCK #4,128,902</text>
            <text x="760" y="480" textAnchor="end" fontFamily="JetBrains Mono" fontSize="12" fill="rgba(255,255,255,0.35)">CHAIN · D2E-MAINNET</text>
          </svg>
        </div>
      </div>
    </section>
  );
}
