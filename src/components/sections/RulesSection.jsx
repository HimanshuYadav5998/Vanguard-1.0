import React, { useRef, useState } from 'react';
import { Check, Clock } from 'lucide-react';
import { RULES_OF_ENGAGEMENT } from '../../content/rules';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function RulesSection() {
  const [activeId, setActiveId] = useState(RULES_OF_ENGAGEMENT[0].id);
  const tabRefs = useRef([]);

  const activeRule =
    RULES_OF_ENGAGEMENT.find((r) => r.id === activeId) || RULES_OF_ENGAGEMENT[0];

  const handleKeyDown = (e, index) => {
    const total = RULES_OF_ENGAGEMENT.length;
    let nextIndex = null;

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIndex = (index + 1) % total;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextRule = RULES_OF_ENGAGEMENT[nextIndex];
      setActiveId(nextRule.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="rules"
      aria-labelledby="rules-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#101014] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            headingId="rules-heading"
            eyebrow="RULES OF ENGAGEMENT"
            title="RULES OF ENGAGEMENT."
            subtitle="Confirmed rules are published here; remaining categories are marked to be announced."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr] lg:gap-8">
          {/* Tab List */}
          <Reveal variant="left" delay={100}>
            <div
              role="tablist"
              aria-label="Rules categories"
              className="flex flex-wrap gap-2 lg:flex-col lg:gap-2"
            >
            {RULES_OF_ENGAGEMENT.map((rule, index) => {
              const isSelected = rule.id === activeRule.id;
              return (
                <button
                  key={rule.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`rule-tab-${rule.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`rule-panel-${rule.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(rule.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`chamfer-sm flex items-center justify-between gap-3 border px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? 'border-[#FF4655] bg-[#25252B] text-[#E7E7EA]'
                      : 'border-[#34343C] bg-[#17171D] text-[#A8A8B2] hover:border-[#A8A8B2] hover:text-[#E7E7EA]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs tracking-[0.12em] ${
                        isSelected ? 'text-[#FF6E7A]' : 'text-[#A8A8B2]'
                      }`}
                    >
                      {rule.code}
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-[0.1em] uppercase sm:text-sm">
                      {rule.title}
                    </span>
                  </div>

                  <span className="hidden font-mono text-xs tracking-[0.12em] text-[#A8A8B2] sm:inline-block">
                    {rule.confirmed ? 'CONFIRMED' : 'TBA'}
                  </span>
                </button>
              );
            })}
            </div>
          </Reveal>

          {/* Active Rule Panel */}
          <Reveal variant="right" delay={200} className="flex">
            <div
              id={`rule-panel-${activeRule.id}`}
              role="tabpanel"
              aria-labelledby={`rule-tab-${activeRule.id}`}
              tabIndex={0}
              className="chamfer-lg flex w-full flex-col justify-between border border-[#34343C] bg-[#25252B] p-6 sm:p-8"
            >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#34343C] pb-4">
                <div>
                  <p className="font-hud text-xs text-[#A8A8B2]">
                    DIRECTIVE // {activeRule.code}
                  </p>
                  <h3 className="heading-card mt-1 text-[#E7E7EA]">
                    {activeRule.title}
                  </h3>
                </div>

                {activeRule.confirmed ? (
                  <span className="chamfer-sm inline-flex items-center gap-2 border border-[#A82830] bg-[#A82830] px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#E7E7EA] uppercase">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    CONFIRMED
                  </span>
                ) : (
                  <span className="chamfer-sm inline-flex items-center gap-2 border border-[#34343C] bg-[#101014] px-3 py-1.5 font-mono text-xs tracking-[0.14em] text-[#A8A8B2] uppercase">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    TO BE ANNOUNCED
                  </span>
                )}
              </div>

              <p className="mt-5 text-lg font-semibold text-[#E7E7EA] sm:text-xl">
                {activeRule.summary}
              </p>

              <ul className="mt-5 space-y-3">
                {activeRule.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-base leading-relaxed text-[#E7E7EA]"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-2.5 h-1.5 w-1.5 shrink-0 ${
                        activeRule.confirmed ? 'bg-[#FF4655]' : 'bg-[#A8A8B2]'
                      }`}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#34343C] pt-4">
              <p className="font-mono text-xs tracking-[0.12em] text-[#A8A8B2]">
                {activeRule.confirmed
                  ? 'STATUS: CONFIRMED FOR VANGUARD 1.0'
                  : 'STATUS: TO BE ANNOUNCED'}
              </p>
            </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
