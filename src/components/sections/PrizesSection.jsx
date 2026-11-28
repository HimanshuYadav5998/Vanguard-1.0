import React from 'react';
import { Award, Lock } from 'lucide-react';
import { PRIZES_DATA } from '../../content/prizes';
import { SITE_CONFIG } from '../../content/site';
import { CountUp } from '../ui/CountUp';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function PrizeCard({ tier }) {
  return (
    <article
      className={`tactical-card chamfer-md relative flex flex-1 flex-col justify-between border p-6 sm:p-7 ${
        tier.featured
          ? 'border-[#A82830] bg-[#17171D]'
          : 'border-[#34343C] bg-[#25252B]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-0 right-6 left-0 h-[3px] ${
          tier.featured ? 'bg-[#FF4655]' : 'bg-[#34343C]'
        }`}
      />

      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#FF6E7A] sm:text-sm">
            RANK {tier.rank}
          </span>
          <Award
            className={`h-5 w-5 ${tier.featured ? 'text-[#FF6E7A]' : 'text-[#A8A8B2]'}`}
            aria-hidden="true"
          />
        </div>

        <h3 className="heading-card mt-3 text-[#E7E7EA]">
          {tier.title}
        </h3>
        <p className="font-hud mt-1 text-xs text-[#A8A8B2]">{tier.subtitle}</p>
      </div>

      <div className="mt-6 border-t border-[#34343C] pt-4">
        <p className="font-hud text-xs text-[#A8A8B2]">REWARD SPLIT</p>
        <p className="heading-prize-amount mt-1 text-[#E7E7EA]">
          <CountUp value={tier.amount} />
        </p>
        <p className="mt-2 text-base leading-relaxed text-[#A8A8B2]">{tier.perks}</p>
      </div>
    </article>
  );
}

export function PrizesSection() {
  const isConfirmed = SITE_CONFIG.prizePoolConfirmed;

  return (
    <section
      id="prizes"
      aria-labelledby="prizes-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#101014] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            headingId="prizes-heading"
            eyebrow={PRIZES_DATA.eyebrow}
            title={PRIZES_DATA.title}
          />
        </Reveal>

        {/* Centerpiece Prize Pool Banner — Pool Figure Gated Behind prizePoolConfirmed */}
        <Reveal variant="scale" delay={100}>
          <div className="tactical-card chamfer-lg relative mt-8 overflow-hidden border border-[#34343C] bg-[#17171D] p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_right,rgba(168,40,48,0.22),transparent_70%)]"
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 border border-[#A82830] bg-[#A82830] px-3 py-1">
                  <Lock className="h-3.5 w-3.5 text-[#E7E7EA]" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#E7E7EA] uppercase">
                    {isConfirmed ? 'CONFIRMED PRIZE POOL' : 'PRIZE POOL // PENDING'}
                  </span>
                </div>

                <p className="heading-prize-pool mt-4 text-[#E7E7EA]">
                  {isConfirmed ? SITE_CONFIG.prizePool : PRIZES_DATA.unconfirmedHeadline}
                </p>
              </div>

              <p className="max-w-sm text-base leading-relaxed text-[#A8A8B2]">
                {isConfirmed
                  ? 'Prize split and award breakdown will be published prior to kickoff.'
                  : PRIZES_DATA.unconfirmedNote}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Stepped Podium Tiers */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-end">
          {PRIZES_DATA.tiers.map((tier, index) => (
            <Reveal
              key={tier.rank}
              variant="scale"
              delay={Math.min((index + 1) * 100, 400)}
              className={`flex flex-col ${tier.featured ? 'lg:-translate-y-2' : ''}`}
            >
              <PrizeCard tier={tier} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-6 border-l-2 border-[#FF4655] pl-4 text-base leading-relaxed text-[#A8A8B2]">
            {PRIZES_DATA.specialTracksNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
