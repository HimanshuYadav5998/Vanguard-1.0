import React from 'react';
import axiomAvif640 from '../../assets/optimized/char-axiom-640.avif';
import axiomAvif1080 from '../../assets/optimized/char-axiom-1080.avif';
import axiomWebp640 from '../../assets/optimized/char-axiom-640.webp';
import axiomWebp1080 from '../../assets/optimized/char-axiom-1080.webp';
import verdaAvif640 from '../../assets/optimized/char-verda-640.avif';
import verdaAvif1080 from '../../assets/optimized/char-verda-1080.avif';
import verdaWebp640 from '../../assets/optimized/char-verda-640.webp';
import verdaWebp1080 from '../../assets/optimized/char-verda-1080.webp';
import { SITE_CONFIG } from '../../content/site';
import { RegisterButton } from '../ui/RegisterButton';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function CharacterPortrait({ name, division, accent, avif640, avif1080, webp640, webp1080, alt }) {
  const isCyan = accent === 'cyan';
  const borderClass = isCyan ? 'border-[#36D6E7]/55' : 'border-[#7CFF4F]/55';
  const accentText = isCyan ? 'text-[#36D6E7]' : 'text-[#7CFF4F]';
  const barBg = isCyan ? 'bg-[#36D6E7]' : 'bg-[#7CFF4F]';

  return (
    <figure className={`chamfer-md relative overflow-hidden border ${borderClass} bg-[#17171D]`}>
      <span aria-hidden="true" className={`absolute top-0 bottom-0 left-0 z-10 w-[3px] ${barBg}`} />
      <picture>
        <source
          type="image/avif"
          srcSet={`${avif640} 640w, ${avif1080} 1080w`}
          sizes="(min-width: 1024px) 24vw, 46vw"
        />
        <source
          type="image/webp"
          srcSet={`${webp640} 640w, ${webp1080} 1080w`}
          sizes="(min-width: 1024px) 24vw, 46vw"
        />
        <img
          src={webp1080}
          width="640"
          height="857"
          alt={alt}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover object-top"
        />
      </picture>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 px-4 py-3">
        <p className={`font-mono text-xs tracking-[0.16em] ${accentText}`}>
          {division}
        </p>
        <p className="heading-card text-[#E7E7EA]">
          {name}
        </p>
      </figcaption>
    </figure>
  );
}

export function SquadSection() {
  const { squad } = SITE_CONFIG;

  return (
    <section
      id="squad"
      aria-labelledby="squad-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#17171D] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Desktop Left Character: AXIOM */}
          <Reveal variant="left" className="hidden lg:col-span-3 lg:block">
            <CharacterPortrait
              name="AXIOM"
              division="UNIT 01 // TECH"
              accent="cyan"
              avif640={axiomAvif640}
              avif1080={axiomAvif1080}
              webp640={axiomWebp640}
              webp1080={axiomWebp1080}
              alt="AXIOM character artwork representing technology"
            />
          </Reveal>

          {/* Center Roster & Squad Slots (1 to 3 Members) */}
          <Reveal delay={100} className="lg:col-span-6">
            <SectionHeading
              headingId="squad-heading"
              eyebrow={squad.eyebrow}
              title={squad.title}
              subtitle={squad.lead}
            />

            {/* Mobile Duo Art Strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
              <CharacterPortrait
                name="AXIOM"
                division="TECH"
                accent="cyan"
                avif640={axiomAvif640}
                avif1080={axiomAvif1080}
                webp640={axiomWebp640}
                webp1080={axiomWebp1080}
                alt="AXIOM character artwork representing technology"
              />
              <CharacterPortrait
                name="VERDA"
                division="NATURE"
                accent="green"
                avif640={verdaAvif640}
                avif1080={verdaAvif1080}
                webp640={verdaWebp640}
                webp1080={verdaWebp1080}
                alt="VERDA character artwork representing nature and sustainability"
              />
            </div>

            {/* 1, 2 or 3 Member Roster Rows (no REQUIRED/OPTIONAL badges) */}
            <div className="mt-6 space-y-3">
              {squad.slots.map((item) => {
                const borderBar =
                  item.accent === 'cyan'
                    ? 'border-l-2 border-l-[#36D6E7]'
                    : item.accent === 'green'
                      ? 'border-l-2 border-l-[#7CFF4F]'
                      : 'border-l-2 border-l-[#A8A8B2]';

                return (
                  <div
                    key={item.slot}
                    className={`tactical-card chamfer-sm border border-[#34343C] ${borderBar} bg-[#101014] px-5 py-4`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="heading-card text-[#E7E7EA]">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#A8A8B2]">
                        {item.slot}
                      </span>
                    </div>
                    <p className="mt-1.5 text-base text-[#A8A8B2]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-[#34343C] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#E7E7EA] uppercase sm:text-sm">
                  {squad.campaignLine}
                </p>
                <p className="mt-1 text-base text-[#A8A8B2]">
                  {squad.registrationNote}
                </p>
              </div>
              <RegisterButton mode="squad" size="md" className="shrink-0" />
            </div>
          </Reveal>

          {/* Desktop Right Character: VERDA */}
          <Reveal variant="right" delay={200} className="hidden lg:col-span-3 lg:block">
            <CharacterPortrait
              name="VERDA"
              division="UNIT 02 // NATURE"
              accent="green"
              avif640={verdaAvif640}
              avif1080={verdaAvif1080}
              webp640={verdaWebp640}
              webp1080={verdaWebp1080}
              alt="VERDA character artwork representing nature and sustainability"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
