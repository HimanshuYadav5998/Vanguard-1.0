import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { IntroSequence } from './components/intro/IntroSequence';
import { Navbar } from './components/layout/Navbar';
import { MobileRegisterBar } from './components/layout/MobileRegisterBar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';

const VisionSection = lazy(() =>
  import('./components/sections/VisionSection').then((m) => ({ default: m.VisionSection }))
);
const MissionsSection = lazy(() =>
  import('./components/sections/MissionsSection').then((m) => ({ default: m.MissionsSection }))
);
const TimelineSection = lazy(() =>
  import('./components/sections/TimelineSection').then((m) => ({ default: m.TimelineSection }))
);
const RulesSection = lazy(() =>
  import('./components/sections/RulesSection').then((m) => ({ default: m.RulesSection }))
);
const SquadSection = lazy(() =>
  import('./components/sections/SquadSection').then((m) => ({ default: m.SquadSection }))
);
const ArenaSection = lazy(() =>
  import('./components/sections/ArenaSection').then((m) => ({ default: m.ArenaSection }))
);
const PrizesSection = lazy(() =>
  import('./components/sections/PrizesSection').then((m) => ({ default: m.PrizesSection }))
);
const SponsorsSection = lazy(() =>
  import('./components/sections/SponsorsSection').then((m) => ({ default: m.SponsorsSection }))
);
const ContactSection = lazy(() =>
  import('./components/sections/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({ default: m.Footer }))
);

// Maps every section in DOM order to its nav item (unlisted sections inherit the previous nav item)
const SECTION_TO_NAV = [
  { id: 'home', nav: 'home' },
  { id: 'about', nav: 'about' },
  { id: 'vision', nav: 'about' },
  { id: 'missions', nav: 'missions' },
  { id: 'timeline', nav: 'timeline' },
  { id: 'rules', nav: 'timeline' },
  { id: 'squad', nav: 'timeline' },
  { id: 'arena', nav: 'arena' },
  { id: 'prizes', nav: 'prizes' },
  { id: 'sponsors', nav: 'sponsors' },
  { id: 'contact', nav: 'contact' },
];

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [belowFoldReady, setBelowFoldReady] = useState(() => {
    if (typeof window === 'undefined') return true;
    const h = window.location.hash;
    return Boolean(h && h !== '#home' && h !== '#about');
  });
  const [activeSection, setActiveSection] = useState('home');
  const appRef = useRef(null);

  useEffect(() => {
    if (belowFoldReady) return;
    const id = window.requestAnimationFrame(() => setBelowFoldReady(true));
    return () => window.cancelAnimationFrame(id);
  }, [belowFoldReady]);

  useEffect(() => {
    let rafId = null;

    const updateActiveNav = () => {
      rafId = null;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight > window.innerHeight && scrollBottom >= docHeight - 36) {
        setActiveSection('contact');
        return;
      }

      const triggerY = 160;
      let currentNav = 'home';

      for (const entry of SECTION_TO_NAV) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentNav = entry.nav;
        } else {
          break;
        }
      }

      setActiveSection(currentNav);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveNav);
    };

    const initTimer = window.setTimeout(updateActiveNav, 120);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!introDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx;
    let cancelled = false;
    let frame = null;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        frame = window.requestAnimationFrame(() => {
          ctx = gsap.context(() => {
            gsap.utils.toArray('.reveal-section').forEach((section) => {
              const rect = section.getBoundingClientRect();
              if (rect.top < window.innerHeight * 0.9) return;
              gsap.from(section, {
                y: 16,
                opacity: 0,
                duration: 0.36,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 88%',
                  once: true,
                },
              });
            });
          }, appRef);
        });
      }
    );

    return () => {
      cancelled = true;
      if (frame !== null) window.cancelAnimationFrame(frame);
      ctx?.revert();
    };
  }, [introDone]);

  return (
    <div ref={appRef} className="relative min-h-screen bg-[#101014] text-[#E7E7EA]">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Static subtle 3.5% film grain overlay */}
      <div aria-hidden="true" className="film-grain-overlay" />

      {/* 6.5s Entry Sequence (plays once per session) */}
      <IntroSequence onDone={() => setIntroDone(true)} />

      {/* Sticky Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Single-Flow Main Content */}
      <main id="main-content" data-intro-done={introDone ? 'true' : 'false'}>
        <HeroSection />
        <AboutSection />
        {belowFoldReady && (
          <Suspense fallback={<div className="min-h-screen bg-[#101014]" />}>
            <VisionSection />
            <MissionsSection />
            <TimelineSection />
            <RulesSection />
            <SquadSection />
            <ArenaSection />
            <PrizesSection />
            <SponsorsSection />
            <ContactSection />
          </Suspense>
        )}
      </main>

      {belowFoldReady && (
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      )}

      {/* Mobile Sticky Bottom CTA Bar */}
      <MobileRegisterBar />
    </div>
  );
}
