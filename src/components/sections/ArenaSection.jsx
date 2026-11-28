import React, { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import mapAvif480 from '../../assets/optimized/map-hud-minimap-480.avif';
import mapAvif960 from '../../assets/optimized/map-hud-minimap-960.avif';
import mapAvif1600 from '../../assets/optimized/map-hud-minimap-1600.avif';
import mapWebp480 from '../../assets/optimized/map-hud-minimap-480.webp';
import mapWebp960 from '../../assets/optimized/map-hud-minimap-960.webp';
import mapWebp1600 from '../../assets/optimized/map-hud-minimap-1600.webp';
import { ARENA_DATA } from '../../content/arena';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function TacticalPinSvg({ color }) {
  return (
    <svg viewBox="0 0 64 88" className="h-full w-full drop-shadow-[0_0_8px_rgba(0,0,0,0.85)]" fill="none">
      {/* Ground mask ellipse covers the underlying source pin ring completely */}
      <ellipse cx="32" cy="79" rx="18" ry="7" fill="#101014" fillOpacity="0.92" />
      <path
        d="M32 4C16.536 4 4 16.536 4 32C4 52.5 32 80 32 80C32 80 60 52.5 60 32C60 16.536 47.464 4 32 4Z"
        fill={color}
        stroke="#101014"
        strokeWidth="3"
      />
      <circle cx="32" cy="31" r="11" fill="#101014" />
      <circle cx="32" cy="31" r="4.5" fill={color} />
    </svg>
  );
}

export function ArenaSection() {
  const [selectedPinId, setSelectedPinId] = useState(ARENA_DATA.pins[0].id);
  const activePin = ARENA_DATA.pins.find((p) => p.id === selectedPinId) || ARENA_DATA.pins[0];

  return (
    <section
      id="arena"
      aria-labelledby="arena-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#17171D] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              headingId="arena-heading"
              eyebrow={ARENA_DATA.eyebrow}
              title={ARENA_DATA.title}
              subtitle="Hosted at the Kalpana Chawla Block and the ABES Engineering College Auditorium."
            />

            <Button
              as="a"
              href={ARENA_DATA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="crimson"
              size="md"
              className="self-start lg:self-end"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>OPEN IN GOOGLE MAPS</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        {/* Tactical Minimap + Venue Blocks Sidebar */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
          <Reveal variant="left" delay={100} className="flex">
            <div className="chamfer-lg relative w-full overflow-hidden border border-[#34343C] bg-[#101014]">
            <div className="relative aspect-[1600/813] w-full">
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${mapAvif480} 480w, ${mapAvif960} 960w, ${mapAvif1600} 1600w`}
                  sizes="(min-width: 1024px) 68vw, 100vw"
                />
                <source
                  type="image/webp"
                  srcSet={`${mapWebp480} 480w, ${mapWebp960} 960w, ${mapWebp1600} 1600w`}
                  sizes="(min-width: 1024px) 68vw, 100vw"
                />
                <img
                  src={mapWebp1600}
                  width="1600"
                  height="813"
                  alt="HUD tactical minimap of ABES Engineering College campus"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </picture>

              {/* HTML Overlays aligned directly over the baked-in blank HUD plates */}
              {ARENA_DATA.hudPlates.map((plate) => {
                const isCyan = plate.accent === 'cyan';
                return (
                  <div
                    key={plate.id}
                    style={{
                      ...(plate.leftPct !== undefined ? { left: `${plate.leftPct}%` } : {}),
                      ...(plate.rightPct !== undefined ? { right: `${plate.rightPct}%` } : {}),
                      top: `${plate.topPct}%`,
                      minWidth: `${plate.minWidthPct}%`,
                    }}
                    className={`pointer-events-none absolute border bg-[#101014]/96 px-1.5 py-0.5 sm:px-2 md:py-1 xl:px-2.5 ${
                      isCyan ? 'border-[#36D6E7]/85' : 'border-[#7CFF4F]/85'
                    }`}
                  >
                    <p
                      className={`font-mono text-[7px] leading-tight font-semibold tracking-[0.08em] whitespace-nowrap md:text-[9px] xl:text-xs xl:tracking-[0.12em] ${
                        isCyan ? 'text-[#36D6E7]' : 'text-[#7CFF4F]'
                      }`}
                    >
                      {plate.label}
                    </p>
                    <p className="font-mono text-[6px] leading-tight tracking-[0.08em] text-[#E7E7EA] whitespace-nowrap md:text-[8px] xl:text-[11px]">
                      {plate.sublabel}
                    </p>
                  </div>
                );
              })}

              {/* Recoloured Custom SVG Pins */}
              {ARENA_DATA.pins.map((pin) => {
                const isCyan = pin.accent === 'cyan';
                const pinColor = isCyan ? '#36D6E7' : '#7CFF4F';
                const isSelected = activePin.id === pin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${pin.label} — ${pin.zone}`}
                    onClick={() => setSelectedPinId(pin.id)}
                    style={{
                      left: `${pin.leftPct}%`,
                      top: `${pin.topPct}%`,
                      width: `${pin.widthPct}%`,
                      height: `${pin.heightPct}%`,
                    }}
                    className={`absolute transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-[#FF4655] ${
                      isSelected ? 'scale-105' : 'hover:scale-105'
                    }`}
                  >
                    <TacticalPinSvg color={pinColor} />
                  </button>
                );
              })}
            </div>

            {/* Minimap Active Marker Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#34343C] bg-[#101014] px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 ${
                    activePin.accent === 'cyan' ? 'bg-[#36D6E7]' : 'bg-[#7CFF4F]'
                  }`}
                />
                <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#E7E7EA] uppercase sm:text-sm">
                  {activePin.label} · {activePin.zone}
                </span>
              </div>
              <span className="font-hud text-xs text-[#A8A8B2]">
                DECORATIVE MAP
              </span>
            </div>
            </div>
          </Reveal>

          {/* Venue Logistics & Callouts Ledger */}
          <Reveal variant="right" delay={200} className="flex">
            <aside className="tactical-card chamfer-md flex w-full flex-col justify-between border border-[#34343C] bg-[#101014] p-6">
            <div>
              <p className="font-hud text-xs text-[#FF6E7A]">
                CONFIRMED VENUE
              </p>
              <h3 className="heading-card mt-2 text-[#E7E7EA]">
                {ARENA_DATA.venueName}
              </h3>
              <p className="mt-1 text-base text-[#A8A8B2]">{ARENA_DATA.locationLine}</p>

              <div className="mt-5 border-y border-[#34343C] py-4">
                <p className="font-hud text-xs text-[#A8A8B2]">
                  VENUE BLOCKS
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {ARENA_DATA.venueBlocks.map((block) => (
                    <li
                      key={block}
                      className="flex items-center gap-2.5 text-base font-semibold text-[#E7E7EA]"
                    >
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#FF4655]" />
                      <span>{block}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 font-hud text-xs text-[#A8A8B2]">
                DECORATIVE MAP LABELS
              </p>
              <ul className="mt-2.5 divide-y divide-[#34343C]">
                {ARENA_DATA.zones.map((zone) => (
                  <li key={zone.code} className="flex items-baseline justify-between gap-3 py-2.5">
                    <div>
                      <span className="font-mono text-xs text-[#FF6E7A]">
                        {zone.code}
                      </span>{' '}
                      <span className="text-base font-semibold text-[#E7E7EA]">
                        {zone.name}
                      </span>
                    </div>
                    <span className="text-right text-xs text-[#A8A8B2]">
                      {zone.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
