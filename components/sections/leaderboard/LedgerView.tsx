"use client";

import { useEffect, useState } from "react";
import { fetchTransactionsRecent, Transaction } from "@/lib/api";

function shortTxid(txid: string | null): string {
  if (!txid) return "—";
  return `${txid.slice(0, 6)}..${txid.slice(-2)}`;
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function LedgerView() {
  const [txs, setTxs] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactionsRecent(8)
      .then(setTxs)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section
      id="ledger"
      className="snap-section ledger-section"
      data-screen-label="05 Ledger"
    >
      <div
        className="section-header"
        style={{ textAlign: "center", margin: "0 auto 80px" }}
      >
        <div
          className="section-label"
          style={{ display: "flex", justifyContent: "center" }}
        >
          06 / TRANSACTION LEDGER
        </div>
        <h2 className="section-title" style={{ textAlign: "center" }}>
          트랜잭션 원장
        </h2>
        <p className="section-hook" style={{ textAlign: "center" }}>
          모든 주행 보상과 분배 내역은 블록체인에 기록되어 누구나 검증할 수
          있습니다.
          <br />
          비정상 거래는 자동 플래그됩니다.
        </p>
      </div>

      <div className="view-content">
        <div className="ledger-visual-full">
          <svg
            viewBox="0 0 800 500"
            preserveAspectRatio="xMidYMid meet"
            width="100%"
            style={{ maxWidth: "100%", display: "block", margin: "0 auto" }}
          >
            <defs>
              <pattern
                id="bf-grid-ledger"
                width="48"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 48 0 L 0 0 0 36"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="800" height="500" fill="url(#bf-grid-ledger)" />

            <text
              x="40"
              y="45"
              fontFamily="JetBrains Mono"
              fontSize="14"
              fill="rgba(255,255,255,0.4)"
              letterSpacing="2"
            >
              PUBLIC LEDGER · LAST 8 TX
            </text>
            <text
              x="760"
              y="45"
              textAnchor="end"
              fontFamily="JetBrains Mono"
              fontSize="14"
              fill="oklch(0.84 0.19 150)"
            >
              ● VERIFIED
            </text>

            {loading ? (
              <text
                x="400"
                y="260"
                textAnchor="middle"
                fontFamily="JetBrains Mono"
                fontSize="14"
                fill="rgba(255,255,255,0.3)"
              >
                로딩 중...
              </text>
            ) : txs.length === 0 ? (
              <text
                x="400"
                y="260"
                textAnchor="middle"
                fontFamily="JetBrains Mono"
                fontSize="14"
                fill="rgba(255,255,255,0.3)"
              >
                트랜잭션 데이터가 없습니다
              </text>
            ) : (
              txs.map((tx, i) => {
                const y = 90 + i * 48;
                return (
                  <g key={i}>
                    <line
                      x1="40"
                      y1={y + 30}
                      x2="760"
                      y2={y + 30}
                      stroke="rgba(255,255,255,0.06)"
                    />
                    <text
                      x="40"
                      y={y + 18}
                      fontFamily="JetBrains Mono"
                      fontSize="15"
                      fill="rgba(255,255,255,0.7)"
                    >
                      {shortTxid(tx.txid)}
                    </text>
                    <text
                      x="200"
                      y={y + 18}
                      fontFamily="JetBrains Mono"
                      fontSize="13"
                      fill="rgba(255,255,255,0.55)"
                    >
                      {tx.vehicle_id}
                    </text>
                    <text
                      x="370"
                      y={y + 18}
                      fontFamily="JetBrains Mono"
                      fontSize="15"
                      fill="rgba(255,255,255,0.45)"
                    >
                      {tx.distance_km.toFixed(1)} km
                    </text>
                    <text
                      x="500"
                      y={y + 18}
                      fontFamily="Space Grotesk"
                      fontSize="17"
                      fill="oklch(0.84 0.19 150)"
                      fontWeight="500"
                    >
                      +{tx.amo_reward.toFixed(3)} AMO
                    </text>
                    <text
                      x="660"
                      y={y + 18}
                      fontFamily="JetBrains Mono"
                      fontSize="14"
                      fill="rgba(255,255,255,0.4)"
                    >
                      {formatTime(tx.timestamp)}
                    </text>
                    <circle
                      cx="745"
                      cy={y + 14}
                      r="4"
                      fill="oklch(0.84 0.19 150)"
                    />
                  </g>
                );
              })
            )}

            <text
              x="40"
              y="480"
              fontFamily="JetBrains Mono"
              fontSize="12"
              fill="rgba(255,255,255,0.35)"
            >
              CHAIN · D2E-MAINNET
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
