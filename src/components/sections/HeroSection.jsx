import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import heroAvif480 from '../../assets/optimized/scene-plaza-hologram-480.avif';
import heroAvif960 from '../../assets/optimized/scene-plaza-hologram-960.avif';
import heroAvif1600 from '../../assets/optimized/scene-plaza-hologram-1600.avif';
import heroWebp480 from '../../assets/optimized/scene-plaza-hologram-480.webp';
import heroWebp960 from '../../assets/optimized/scene-plaza-hologram-960.webp';
import heroWebp1600 from '../../assets/optimized/scene-plaza-hologram-1600.webp';
import { SITE_CONFIG } from '../../content/site';
import { Button } from '../ui/Button';
import { RegisterButton } from '../ui/RegisterButton';
import { Reveal } from '../ui/Reveal';

function getCountdownParts(targetISO) {
  if (!targetISO) return null;
  const diff = Date.parse(targetISO) - Date.now();
  if (Number.isNaN(diff) || diff <= 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  return `${String(days).padStart(2, '0')}D : ${String(hours).padStart(2, '0')}H : ${String(mins).padStart(2, '0')}M`;
}

export function HeroSection() {
  const [countdown, setCountdown] = useState(() =>
    getCountdownParts(SITE_CONFIG.eventStartISO)
  );

  useEffect(() => {
    if (!SITE_CONFIG.eventStartISO) return;
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(SITE_CONFIG.eventStartISO));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-hidden border-b border-[#34343C] bg-[#101014]"
    >
      {/* Full-bleed Plaza Hologram Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <picture>
          <source
            type="image/avif"
            srcSet={`${heroAvif480} 480w, ${heroAvif960} 960w, ${heroAvif1600} 1600w`}
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet={`${heroWebp480} 480w, ${heroWebp960} 960w, ${heroWebp1600} 1600w`}
            sizes="100vw"
          />
          <img
            src={heroWebp1600}
            width="1600"
            height="900"
            alt="AXIOM and VERDA standing in the plaza over a campus hologram"
            className="h-full w-full object-cover object-[68%_24%] lg:object-[72%_35%]"
            fetchPriority="high"
            decoding="sync"
          />
        </picture>

        <div className="absolute inset-0 bg-gradient-to-r from-[#101014] via-[#101014]/82 to-[#101014]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-[#101014]/60" />
        <div className="tactical-grid-bg absolute inset-0 opacity-45" />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-4 pt-8 pb-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Eyebrow + Event Date */}
          <Reveal variant="wipe">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="chamfer-sm inline-flex items-center gap-2 border border-[#A82830] bg-[#A82830] px-3 py-1 font-mono text-xs font-semibold tracking-[0.16em] text-[#E7E7EA] uppercase">
                <span aria-hidden="true" className="hud-blink h-1.5 w-1.5 bg-[#E7E7EA]" />
                <span>ARENA BRIEFING</span>
              </span>
              <span className="font-hud text-xs text-[#E7E7EA]">
                {countdown ? `T-MINUS ${countdown}` : SITE_CONFIG.eventDateLabel}
              </span>
            </div>
          </Reveal>

          {/* Primary H1 — Max 2 lines on desktop */}
          <Reveal delay={100}>
            <h1 className="heading-hero max-w-[14ch] text-[#E7E7EA]">
              {SITE_CONFIG.primaryTagline}
            </h1>
          </Reveal>

          {/* Sub-headline with thin red structural bar */}
          <Reveal variant="wipe" delay={200}>
            <div className="mt-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-6 w-1 shrink-0 bg-[#FF4655]" />
              <p className="heading-hero-sub text-[#E7E7EA]">
                {SITE_CONFIG.primarySubTagline}
              </p>
            </div>
          </Reveal>

          {/* Lead Copy (>= 16px) */}
          <Reveal delay={300}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#E7E7EA] sm:text-lg">
              {SITE_CONFIG.heroDescription}
            </p>
          </Reveal>

          {/* Action Row */}
          <Reveal delay={400}>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <RegisterButton
                mode="primary"
                size="md"
                className="w-full px-5 text-xs tracking-[0.14em] sm:w-auto sm:px-7 sm:text-sm"
              />
              <Button
                as="a"
                href="#missions"
                variant="outline"
                size="md"
                className="w-full px-5 text-xs tracking-[0.14em] sm:w-auto sm:px-7 sm:text-sm"
              >
                <span>{SITE_CONFIG.cta.exploreMissions}</span>
                <ChevronDown className="h-4 w-4 text-[#FF6E7A]" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom Confirmed Facts Strip — Always visible without scrolling at 1440x900 */}
      <Reveal delay={500} className="relative z-10 border-t border-[#34343C] bg-[#101014]/94 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 divide-y divide-[#34343C] px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="py-3.5 sm:pr-5">
            <p className="font-hud text-xs text-[#A8A8B2]">ORGANISED BY</p>
            <p className="mt-0.5 text-base font-semibold text-[#E7E7EA]">
              {SITE_CONFIG.organisers}
            </p>
          </div>

          <div className="py-3.5 sm:px-5">
            <p className="font-hud text-xs text-[#A8A8B2]">VENUE</p>
            <p className="mt-0.5 text-base font-semibold text-[#E7E7EA]">
              {SITE_CONFIG.venueShort}
            </p>
          </div>

          <div className="py-3.5 sm:pr-5 lg:px-5">
            <p className="font-hud text-xs text-[#A8A8B2]">SQUAD SIZE</p>
            <p className="mt-0.5 text-base font-semibold text-[#E7E7EA]">
              {SITE_CONFIG.teamSize}
            </p>
          </div>

          <div className="py-3.5 sm:pl-5">
            <p className="font-hud text-xs text-[#A8A8B2]">EVENT DATE</p>
            <p className="mt-0.5 font-mono text-sm font-semibold tracking-[0.14em] text-[#E7E7EA]">
              {countdown || SITE_CONFIG.eventDateLabel}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
