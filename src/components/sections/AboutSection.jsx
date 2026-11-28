import React from 'react';
import aerialAvif480 from '../../assets/optimized/arena-aerial-480.avif';
import aerialAvif960 from '../../assets/optimized/arena-aerial-960.avif';
import aerialAvif1600 from '../../assets/optimized/arena-aerial-1600.avif';
import aerialWebp480 from '../../assets/optimized/arena-aerial-480.webp';
import aerialWebp960 from '../../assets/optimized/arena-aerial-960.webp';
import aerialWebp1600 from '../../assets/optimized/arena-aerial-1600.webp';
import { SITE_CONFIG } from '../../content/site';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  const { about } = SITE_CONFIG;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#101014] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <Reveal variant="left" className="lg:col-span-5">
            <SectionHeading
              headingId="about-heading"
              eyebrow={about.eyebrow}
              title={about.title}
            />

            <p className="mt-5 text-base leading-relaxed text-[#E7E7EA] sm:text-lg">
              {about.lead}
            </p>

            {/* 3 Confirmed Facts Only — Rule-Separated Editorial List */}
            <dl className="mt-8 divide-y divide-[#34343C] border-y border-[#34343C]">
              {about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="font-hud shrink-0 text-xs text-[#A8A8B2]">
                    {fact.label}
                  </dt>
                  <dd className="text-base font-semibold text-[#E7E7EA] sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right Offset Campus Aerial Artwork */}
          <Reveal variant="right" delay={200} className="relative lg:col-span-7 lg:pl-6">
            <div
              aria-hidden="true"
              className="chamfer-lg absolute -top-4 -right-2 bottom-4 left-4 hidden border border-[#34343C] bg-[#17171D] sm:block lg:left-10"
            />

            <figure className="chamfer-lg relative overflow-hidden border border-[#34343C] bg-[#17171D]">
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${aerialAvif480} 480w, ${aerialAvif960} 960w, ${aerialAvif1600} 1600w`}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
                <source
                  type="image/webp"
                  srcSet={`${aerialWebp480} 480w, ${aerialWebp960} 960w, ${aerialWebp1600} 1600w`}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
                <img
                  src={aerialWebp1600}
                  width="1600"
                  height="1115"
                  alt="Aerial illustration of the ABES Engineering College campus arena"
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover object-center"
                />
              </picture>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101014]/88 via-transparent to-transparent" />

              <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 border-t border-[#34343C] bg-[#101014]/92 px-5 py-3.5 backdrop-blur-sm">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 bg-[#36D6E7]" aria-hidden="true" />
                  <span className="heading-card text-[#E7E7EA]">
                    ABES ENGINEERING COLLEGE
                  </span>
                </div>
                <span className="font-hud text-xs text-[#A8A8B2]">
                  GHAZIABAD, UP
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
