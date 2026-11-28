import React from 'react';
import { SplitTextReveal } from './SplitTextReveal';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  headingId,
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="mb-2.5 flex items-center gap-3">
          <span aria-hidden="true" className="h-[2px] w-6 bg-[#FF4655]" />
          <span className="font-hud text-xs font-medium text-[#FF6E7A] sm:text-sm">
            {eyebrow}
          </span>
        </div>
      )}
      <SplitTextReveal
        as="h2"
        id={headingId}
        text={title}
        className="heading-section max-w-3xl text-[#E7E7EA]"
      />
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#A8A8B2]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
