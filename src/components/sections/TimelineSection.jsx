import React, { useEffect, useRef, useState } from 'react';
import { TIMELINE_STAGES } from '../../content/timeline';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function getStatusStyles(status) {
  if (status === 'live') {
    return {
      node: 'bg-[#FF4655] ring-4 ring-[#FF4655]/25',
      badge: 'border-[#FF4655] bg-[#FF4655] text-[#101014]',
      label: 'LIVE NOW',
      cardBorder: 'border-[#FF4655]',
    };
  }
  if (status === 'done') {
    return {
      node: 'bg-[#36D6E7]',
      badge: 'border-[#36D6E7]/60 bg-[#101014] text-[#36D6E7]',
      label: 'COMPLETE',
      cardBorder: 'border-[#34343C]',
    };
  }
  return {
    node: 'bg-[#25252B] border-2 border-[#A8A8B2]',
    badge: 'border-[#34343C] bg-[#101014] text-[#A8A8B2]',
    label: 'UPCOMING',
    cardBorder: 'border-[#34343C]',
  };
}

function TimelineStep({ item, variant = 'up', delay = 0, isReached = false }) {
  const styles = getStatusStyles(item.status);
  const hasDate = item.date !== 'TBA';

  const activeNodeClass =
    isReached && item.status !== 'live'
      ? item.status === 'done'
        ? 'bg-[#36D6E7] ring-4 ring-[#36D6E7]/25 scale-110'
        : 'border-[#FF4655] bg-[#FF4655] ring-4 ring-[#FF4655]/25 scale-110'
      : '';

  return (
    <Reveal
      as="li"
      variant={variant}
      delay={delay}
      className="relative pl-8 lg:flex lg:flex-col lg:pl-0"
    >
      {/* Node Marker: vertical rail on mobile, horizontal rail on desktop */}
      <span
        aria-hidden="true"
        className={`absolute top-2 -left-[7px] z-10 h-3.5 w-3.5 transition-all duration-300 lg:static lg:mb-5 ${
          styles.node
        } ${item.status === 'live' ? 'hud-blink' : ''} ${activeNodeClass}`}
      />

      <div
        className={`tactical-card chamfer-sm flex flex-1 flex-col justify-between border ${styles.cardBorder} bg-[#101014] p-5`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#FF6E7A]">
              {item.stage}
            </span>
            <span
              className={`border px-2.5 py-0.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase ${styles.badge}`}
            >
              {styles.label}
            </span>
          </div>

          <h3 className="heading-card mt-3 text-[#E7E7EA]">
            {item.title}
          </h3>

          <p className="mt-2 text-base leading-relaxed text-[#A8A8B2]">
            {item.note}
          </p>
        </div>

        <div className="mt-5 border-t border-[#34343C] pt-3">
          <span className="font-hud block text-xs text-[#A8A8B2]">DATE</span>
          <span
            className={`mt-1 block font-mono text-xs font-semibold tracking-[0.14em] sm:text-sm ${
              hasDate ? 'text-[#E7E7EA]' : 'text-[#A8A8B2]'
            }`}
          >
            {item.date}
          </span>
        </div>
      </div>
    </Reveal>
  );
}

export function TimelineSection() {
  const sectionRef = useRef(null);
  const [railProgress, setRailProgress] = useState(() => {
    if (typeof window === 'undefined') return 1;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0;
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRailProgress(1);
      return;
    }

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress from 0 when section top enters 80% viewport to 1 when section bottom reaches 55% viewport
      const start = vh * 0.8;
      const total = Math.max(1, rect.height * 0.65);
      const raw = (start - rect.top) / total;
      setRailProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      aria-labelledby="timeline-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#17171D] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            headingId="timeline-heading"
            eyebrow="MISSION TIMELINE"
            title="THE MISSION TIMELINE."
            subtitle="Four stages from sign-up to impact."
          />
        </Reveal>

        {/* Mobile: Vertical Rail · Desktop: Horizontal 4-Step Rail */}
        <div className="relative mt-10">
          {/* Desktop horizontal connecting rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[6px] right-8 left-2 hidden h-[1px] bg-[#34343C] lg:block"
          />
          {/* Desktop scroll-linked active progression rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[6px] right-8 left-2 hidden h-[2px] origin-left bg-[#FF4655] will-change-transform lg:block"
            style={{ transform: `scaleX(${railProgress})` }}
          />
          {/* Mobile vertical scroll-linked active progression rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-[7px] w-[2px] origin-top bg-[#FF4655] will-change-transform lg:hidden"
            style={{ transform: `scaleY(${railProgress})` }}
          />

          <ol className="relative ml-2 grid grid-cols-1 gap-6 border-l border-[#34343C] lg:ml-0 lg:grid-cols-4 lg:gap-5 lg:border-l-0">
            {TIMELINE_STAGES.map((item, index) => {
              const stepThreshold = (index + 0.5) / TIMELINE_STAGES.length;
              return (
                <TimelineStep
                  key={item.stage}
                  item={item}
                  variant={index % 2 === 0 ? 'left' : 'right'}
                  delay={Math.min((index + 1) * 100, 400)}
                  isReached={railProgress >= stepThreshold}
                />
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
