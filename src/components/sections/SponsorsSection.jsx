import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../content/site';
import { SPONSORS_DATA } from '../../content/sponsors';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function SponsorSlot({ slot, heightClass }) {
  const hasLogo = Boolean(slot.logo);

  const inner = hasLogo ? (
    <img
      src={slot.logo}
      alt={slot.name || 'Sponsor logo'}
      loading="lazy"
      className="max-h-14 max-w-[78%] object-contain grayscale transition-all duration-200 group-hover:grayscale-0"
    />
  ) : (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E7E7EA] uppercase sm:text-sm">
        YOUR LOGO HERE
      </span>
      <span className="font-mono text-xs tracking-[0.12em] text-[#A8A8B2] uppercase">
        TBA
      </span>
    </div>
  );

  const baseClass = `group flex ${heightClass} items-center justify-center border border-[#34343C] bg-[#101014] px-6 transition-colors duration-200 hover:border-[#A8A8B2]`;

  if (hasLogo && slot.url) {
    return (
      <a
        href={slot.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={slot.name}
        className={baseClass}
      >
        {inner}
      </a>
    );
  }

  return <div className={baseClass}>{inner}</div>;
}

export function SponsorsSection() {
  const contactEmail = SITE_CONFIG.contact.email?.trim();
  const ctaHref = contactEmail ? `mailto:${contactEmail}?subject=VANGUARD%201.0%20Sponsorship` : '#contact';

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#17171D] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              headingId="sponsors-heading"
              eyebrow={SPONSORS_DATA.eyebrow}
              title={SPONSORS_DATA.title}
              subtitle={SPONSORS_DATA.subtitle}
            />

            <Button
              as="a"
              href={ctaHref}
              variant="primary"
              size="md"
              className="self-start lg:self-end"
            >
              <span>{SPONSORS_DATA.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <div className="mt-12 space-y-10">
          {SPONSORS_DATA.tiers.map((tier, tierIndex) => (
            <Reveal key={tier.id} delay={Math.min((tierIndex + 1) * 100, 400)}>
              <div className="mb-3 flex items-center justify-between border-b border-[#34343C] pb-2">
                <span className="font-hud text-xs text-[#E7E7EA] sm:text-sm">{tier.name}</span>
                <span className="font-mono text-xs text-[#A8A8B2]">
                  {tier.slots.length} SLOTS
                </span>
              </div>

              <div className={`grid gap-4 ${tier.columnsClass}`}>
                {tier.slots.map((slot, slotIndex) => (
                  <Reveal
                    key={slot.id}
                    variant="scale"
                    delay={Math.min(((slotIndex % 4) + 1) * 100, 400)}
                  >
                    <SponsorSlot
                      slot={slot}
                      heightClass={tier.slotHeightClass}
                    />
                  </Reveal>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="chamfer-sm mt-10 flex flex-col items-start justify-between gap-4 border border-[#34343C] bg-[#101014] px-6 py-5 sm:flex-row sm:items-center">
            <p className="heading-card text-[#E7E7EA]">
              {SPONSORS_DATA.closingLine}
            </p>
            <a
              href={ctaHref}
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#FF6E7A] uppercase hover:underline sm:text-sm"
            >
              <span>BECOME A STRATEGIC ALLY</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
