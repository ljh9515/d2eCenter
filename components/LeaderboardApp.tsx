'use client';

import { useEffect } from 'react';
import Nav from '@/components/common/Nav';
import SiteFooter from '@/components/common/SiteFooter';
import {
  WeeklyRankingsHero,
  Top3SpotlightView,
  TradingSection,
  PoolView,
  LiveFeedSection,
  LedgerView,
  CO2Section,
  TrendsView,
} from '@/components/sections/leaderboard';

export default function LeaderboardApp() {
  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    const sections = document.querySelectorAll('.snap-section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="page-bg" />
      <Nav active="leaderboard" />
      <main className="snap-container">
        <WeeklyRankingsHero />
        <Top3SpotlightView />
        <TradingSection />
        <PoolView />
        <LiveFeedSection />
        <LedgerView />
        <CO2Section />
        <TrendsView />

        <div className="snap-section">
          <SiteFooter />
        </div>
      </main>
    </>
  );
}
