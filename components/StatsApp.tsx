'use client';

import { useEffect } from 'react';
import Nav from '@/components/common/Nav';
import SiteFooter from '@/components/common/SiteFooter';
import {
  Hero,
  MapSection,
  LiveDataSection,
  BrandsSection,
  BatterySection,
  TradingSection,
  LeaderSection,
  LiveFeedSection,
  PrivacySection,
} from '@/components/sections/stats';

export default function StatsApp() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -80px 0px' }
    );

    const sections = document.querySelectorAll('section[data-screen-label]:not(.hero)');
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="page-bg" />
      <Nav active="home" />
      <main>
        <Hero />
        <div className="divider" />
        <MapSection />
        <div className="divider" />
        <LiveDataSection />
        <div className="divider" />
        <BrandsSection />
        <div className="divider" />
        <BatterySection />
        <div className="divider" />
        <TradingSection />
        <div className="divider" />
        <LeaderSection />
        <div className="divider" />
        <LiveFeedSection />
        <div className="divider" />
        <PrivacySection />

        <SiteFooter />
      </main>
    </>
  );
}
