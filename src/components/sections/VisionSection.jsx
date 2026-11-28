import React from 'react';
import { SITE_CONFIG } from '../../content/site';
import { CountUp } from '../ui/CountUp';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function VisionSection() {
  const { vision } = SITE_CONFIG;

  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#17171D] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <Reveal variant="left" className="lg:sticky lg:top-28">
              <SectionHeading
                headingId="vision-heading"
                eyebrow={vision.eyebrow}
                title={vision.title}
              />

              <div className="tactical-card chamfer-md mt-6 border border-[#34343C] bg-[#101014] p-6">
                <p className="font-hud text-xs text-[#FF6E7A]">
                  {vision.visionTitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#E7E7EA] sm:text-lg">
                  {vision.visionBody}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#FF4655]" />
                <p className="font-mono text-xs tracking-[0.14em] text-[#A8A8B2] uppercase sm:text-sm">
                  {vision.campaignNote}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 5 Numbered Mission Statements */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-3 flex items-center justify-between border-b border-[#34343C] pb-3">
                <span className="font-hud text-xs text-[#A8A8B2]">
                  MISSION DIRECTIVES
                </span>
                <span className="font-mono text-xs text-[#A8A8B2]">
                  01 — 05
                </span>
              </div>
            </Reveal>

            <ol className="divide-y divide-[#34343C]">
              {vision.missions.map((item, index) => (
                <Reveal
                  as="li"
                  key={item.num}
                  delay={Math.min(index * 100, 400)}
                  className="group grid grid-cols-1 gap-2 py-5 sm:grid-cols-[72px_1fr] sm:items-baseline sm:gap-5"
                >
                  <span className="heading-numeral text-[#A8A8B2] transition-colors duration-200 group-hover:text-[#FF4655]">
                    <CountUp value={item.num} />
                  </span>
                  <div>
                    <h3 className="heading-card text-[#E7E7EA]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-[#A8A8B2]">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
