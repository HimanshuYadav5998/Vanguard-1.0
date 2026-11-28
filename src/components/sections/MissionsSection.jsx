import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, Lock, ShieldAlert, X } from 'lucide-react';
import {
  BATTLE_ZONES,
  CLASSIFIED_MISSIONS,
  MISSIONS,
} from '../../content/missions';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function getZoneAccent(zone) {
  if (zone === 'Tech & AI') {
    return {
      bar: 'bg-[#36D6E7]',
      badge: 'border-[#36D6E7]/60 text-[#36D6E7]',
    };
  }
  if (zone === 'Eco & Sustainability') {
    return {
      bar: 'bg-[#7CFF4F]',
      badge: 'border-[#7CFF4F]/60 text-[#7CFF4F]',
    };
  }
  return {
    bar: 'bg-[#FF4655]',
    badge: 'border-[#FF6E7A]/60 text-[#FF6E7A]',
  };
}

function MissionCard({ mission, isClassified, onOpenBriefing }) {
  const accent = getZoneAccent(mission.battleZone);

  return (
    <article className="tactical-card chamfer-md group relative flex flex-col justify-between border border-[#34343C] bg-[#25252B] p-6">
      <span
        aria-hidden="true"
        className={`absolute top-0 right-6 left-0 h-[2px] ${accent.bar}`}
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E7E7EA] sm:text-sm">
            {mission.id}
          </span>
          <span
            className={`border bg-[#101014] px-2.5 py-1 font-mono text-xs tracking-[0.12em] uppercase ${accent.badge}`}
          >
            {mission.threatLevel}
          </span>
        </div>

        <p className="mt-4 font-hud text-xs text-[#A8A8B2]">
          BATTLE ZONE // {mission.battleZone}
        </p>

        <h3 className="heading-card mt-1.5 text-[#E7E7EA]">
          {mission.title}
        </h3>

        {isClassified ? (
          <div className="mt-4 space-y-3 border border-[#34343C] bg-[#101014] p-4">
            <div className="flex items-center gap-2 text-[#FF6E7A]">
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.14em]">
                {mission.statusLabel}
              </span>
            </div>
            <div aria-hidden="true" className="space-y-2 pt-1">
              <div className="h-2.5 w-full bg-[#34343C]" />
              <div className="h-2.5 w-4/5 bg-[#34343C]" />
              <div className="h-2.5 w-3/5 bg-[#34343C]" />
            </div>
            <p className="pt-1 text-base leading-relaxed text-[#A8A8B2]">
              {mission.description}
            </p>
          </div>
        ) : (
          <>
            <p className="mt-3 text-base leading-relaxed text-[#E7E7EA]">
              {mission.description}
            </p>
            <div className="mt-4 border-t border-[#34343C] pt-3">
              <p className="font-hud text-xs text-[#A8A8B2]">
                EXPECTED OUTCOME
              </p>
              <p className="mt-1 text-base leading-relaxed text-[#E7E7EA]">
                {mission.expectedOutcome}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#34343C] pt-4">
        <div className="flex flex-wrap gap-2">
          {mission.tags.map((tag) => (
            <span
              key={tag}
              className="border border-[#34343C] bg-[#101014] px-2.5 py-1 font-mono text-xs tracking-[0.12em] text-[#A8A8B2] uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpenBriefing(mission)}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#E7E7EA] uppercase transition-colors hover:text-[#FF6E7A] focus-visible:outline-2 focus-visible:outline-[#FF4655] sm:text-sm"
        >
          <span>INTEL BRIEFING</span>
          <ChevronRight className="h-4 w-4 text-[#FF6E7A]" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function MissionsSection() {
  const [selectedZone, setSelectedZone] = useState('All Zones');
  const [activeMission, setActiveMission] = useState(null);
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const hasLiveMissions = MISSIONS.length > 0;
  const sourceList = hasLiveMissions ? MISSIONS : CLASSIFIED_MISSIONS;

  const filteredMissions =
    selectedZone === 'All Zones'
      ? sourceList
      : sourceList.filter((m) => m.battleZone === selectedZone);

  const openDrawer = (mission) => {
    lastFocusedRef.current = document.activeElement;
    setActiveMission(mission);
  };

  const closeDrawer = () => {
    setActiveMission(null);
    window.requestAnimationFrame(() => {
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        lastFocusedRef.current.focus();
      }
    });
  };

  useEffect(() => {
    if (!activeMission) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMission]);

  return (
    <section
      id="missions"
      aria-labelledby="missions-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#101014] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              headingId="missions-heading"
              eyebrow="MISSIONS"
              title="THE CHALLENGES ARE SET."
              subtitle="Filter by Battle Zone and open any dossier for its briefing view. Problem statements are to be announced."
            />

            {!hasLiveMissions && (
              <div className="chamfer-sm inline-flex items-center gap-2.5 self-start border border-[#A82830] bg-[#A82830] px-4 py-2 lg:self-end">
                <ShieldAlert className="h-4 w-4 shrink-0 text-[#E7E7EA]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#E7E7EA] uppercase">
                  PROBLEM STATEMENTS 
                </span>
              </div>
            )}
          </div>
        </Reveal>

        {/* Battle Zone Filter Bar */}
        <Reveal delay={100}>
          <div
            role="group"
            aria-label="Filter missions by Battle Zone"
            className="mt-8 flex flex-wrap gap-2 border-y border-[#34343C] py-3.5"
          >
            {BATTLE_ZONES.map((zone) => {
              const isSelected = selectedZone === zone;
              return (
                <button
                  key={zone}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedZone(zone)}
                  className={`chamfer-btn px-4 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                    isSelected
                      ? 'bg-[#FF4655] font-semibold text-[#101014]'
                      : 'border border-[#34343C] bg-[#17171D] text-[#A8A8B2] hover:border-[#E7E7EA] hover:text-[#E7E7EA]'
                  }`}
                >
                  {zone}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Mission Dossiers Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMissions.map((mission, index) => (
            <Reveal
              key={mission.id}
              variant="scale"
              delay={((index % 3) + 1) * 100}
              className="flex"
            >
              <MissionCard
                mission={mission}
                isClassified={!hasLiveMissions}
                onOpenBriefing={openDrawer}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Intel Briefing Slide-Over Drawer */}
      {activeMission && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="briefing-drawer-title"
          className="fixed inset-0 z-[90] flex justify-end"
        >
          <div
            onClick={closeDrawer}
            aria-hidden="true"
            className="absolute inset-0 bg-[#101014]/82 backdrop-blur-sm"
          />

          <div className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[#34343C] bg-[#17171D] p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-[#34343C] pb-4">
                <div>
                  <p className="font-hud text-xs text-[#FF6E7A]">
                    INTEL BRIEFING // {activeMission.id}
                  </p>
                  <h3
                    id="briefing-drawer-title"
                    className="heading-card mt-1 text-[#E7E7EA]"
                  >
                    {activeMission.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close Intel Briefing"
                  className="chamfer-sm inline-flex h-10 w-10 items-center justify-center border border-[#34343C] bg-[#25252B] text-[#E7E7EA] hover:border-[#FF4655]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div className="grid grid-cols-2 gap-3 border border-[#34343C] bg-[#101014] p-4">
                  <div>
                    <p className="font-hud text-xs text-[#A8A8B2]">BATTLE ZONE</p>
                    <p className="mt-1 text-base font-semibold text-[#E7E7EA]">
                      {activeMission.battleZone}
                    </p>
                  </div>
                  <div>
                    <p className="font-hud text-xs text-[#A8A8B2]">THREAT LEVEL</p>
                    <p className="mt-1 text-base font-semibold text-[#E7E7EA]">
                      {activeMission.threatLevel}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="font-hud text-xs text-[#A8A8B2]">BRIEFING SUMMARY</p>
                  <p className="mt-2 text-base leading-relaxed text-[#E7E7EA]">
                    {activeMission.description}
                  </p>
                </div>

                <div>
                  <p className="font-hud text-xs text-[#A8A8B2]">EXPECTED OUTCOME</p>
                  <p className="mt-2 text-base leading-relaxed text-[#E7E7EA]">
                    {activeMission.expectedOutcome}
                  </p>
                </div>

                {!hasLiveMissions && (
                  <div className="chamfer-sm border border-[#A82830] bg-[#101014] p-4">
                    <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FF6E7A] uppercase">
                      PROBLEM STATEMENT
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-[#E7E7EA]">
                      Problem statement details will be published here once announced.
                    </p>
                  </div>
                )}

                {activeMission.briefingDetails?.length > 0 && (
                  <div>
                    <p className="font-hud text-xs text-[#A8A8B2]">MISSION PARAMETERS</p>
                    <ul className="mt-2 space-y-2">
                      {activeMission.briefingDetails.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-base text-[#E7E7EA]"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#FF4655]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 border-t border-[#34343C] pt-4">
              <button
                type="button"
                onClick={closeDrawer}
                className="chamfer-btn w-full border border-[#34343C] bg-[#25252B] py-3 font-mono text-xs tracking-[0.16em] text-[#E7E7EA] uppercase hover:border-[#FF4655]"
              >
                CLOSE BRIEFING [ESC]
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
