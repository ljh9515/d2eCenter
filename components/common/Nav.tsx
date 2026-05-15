'use client';

import Link from 'next/link';
import Image from 'next/image';

export type NavActive = 'home' | 'leaderboard' | 'market';

interface NavProps {
  active?: NavActive;
}

export default function Nav({ active = 'home' }: NavProps) {
  const links: { id: NavActive; label: string; href: string }[] = [
    { id: 'home', label: '홈', href: '/' },
    { id: 'leaderboard', label: '리더보드', href: '/leaderboard' },
    { id: 'market', label: '데이터 마켓', href: '/market' },
  ];

  return (
    <nav className="nav">
      <div className="nav-logo">
        <Image src="/amo-logo-white-ribbon.png" alt="AMO Logo" width={80} height={32} style={{ objectFit: 'contain' }} />
      </div>
      <div className="nav-links">
        {links.map((l) => (
          <Link
            key={l.id}
            href={l.href}
            className={active === l.id ? 'active' : ''}
            style={{ fontFamily: 'ui-sans-serif' }}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div className="nav-cta-spacer" aria-hidden="true" />
    </nav>
  );
}
