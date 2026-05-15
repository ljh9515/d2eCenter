"use client";

import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <Image
              src="/amo-logo-white-ribbon.png"
              alt="AMO Logo"
              width={80}
              height={32}
              style={{ objectFit: "contain" }}
            />
          </div>
          <div className="footer-tagline">Drive-to-Earn · AMO Labs Network</div>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <div className="footer-col-title">Product</div>
            <a href="/">홈</a>
            <a href="/leaderboard">리더보드</a>
            <a href="/market">데이터 마켓</a>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Company</div>
            <a
              href="https://d2e.amo.foundation/"
              target="_blank"
              rel="noopener noreferrer"
            >
              About us
            </a>
            <a
              href="https://www.amo.foundation/contactus/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact
            </a>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Follow us</div>
            <a
              href="https://medium.com/amo-blockchain"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
            >
              <span className="fs-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="8" fill="currentColor" />
                  <text
                    x="9"
                    y="13"
                    textAnchor="middle"
                    fontFamily="Georgia, serif"
                    fontSize="11"
                    fontWeight="700"
                    fill="var(--bg)"
                  >
                    M
                  </text>
                </svg>
              </span>
              Medium
            </a>
            <a
              href="https://www.youtube.com/channel/UC_e0jJoI9i573GvV7c2iSMw"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
            >
              <span className="fs-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <rect
                    x="1"
                    y="4"
                    width="16"
                    height="10"
                    rx="3"
                    fill="currentColor"
                  />
                  <path d="M7.5 6.5L12 9L7.5 11.5V6.5Z" fill="var(--bg)" />
                </svg>
              </span>
              YouTube
            </a>
            <a
              href="https://www.facebook.com/amoblockchain/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
            >
              <span className="fs-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <rect
                    x="1"
                    y="1"
                    width="16"
                    height="16"
                    rx="3"
                    fill="currentColor"
                  />
                  <path
                    d="M10.5 9.5H12L12.5 7.5H10.5V6.5C10.5 5.95 10.5 5.5 11.5 5.5H12.5V3.8C12.3 3.78 11.6 3.72 10.85 3.72C9.3 3.72 8.25 4.66 8.25 6.35V7.5H6.5V9.5H8.25V14.5H10.5V9.5Z"
                    fill="var(--bg)"
                  />
                </svg>
              </span>
              Facebook
            </a>
            <a
              href="https://t.me/amo_official"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
            >
              <span className="fs-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="8" fill="currentColor" />
                  <path
                    d="M4 9L13.5 5L10.5 14L8.5 11L4 9Z"
                    fill="var(--bg)"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.5 11L10 9.5L13.5 5"
                    stroke="currentColor"
                    strokeWidth="0.8"
                  />
                </svg>
              </span>
              Telegram
            </a>
            <a
              href="https://www.amo.foundation/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
            >
              <span className="fs-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <rect
                    x="1"
                    y="1"
                    width="16"
                    height="16"
                    rx="2"
                    fill="currentColor"
                  />
                  <text
                    x="9"
                    y="13"
                    textAnchor="middle"
                    fontFamily="Helvetica, Arial, sans-serif"
                    fontSize="8"
                    fontWeight="700"
                    fill="var(--bg)"
                  >
                    AMO
                  </text>
                </svg>
              </span>
              AmoFoundation
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">
          © 2026 D2E Live Data Center. All rights reserved.
        </div>
        <div className="footer-legal">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of service</a>
          <a href="#cookies">Cookies settings</a>
        </div>
      </div>
    </footer>
  );
}
