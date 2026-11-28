import React, { useEffect, useRef, useState } from 'react';

export function SplitTextReveal({
  text,
  as = 'h2',
  className = '',
  staggerMs = 45,
  delayMs = 0,
  manualTrigger = false,
  triggered = true,
  ...props
}) {
  const Component = as;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (typeof window.IntersectionObserver === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return false;
  });

  useEffect(() => {
    if (manualTrigger) {
      if (triggered) setIsVisible(true);
      return;
    }

    if (isVisible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(el);
            break;
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible, manualTrigger, triggered]);

  const words = String(text).trim().split(/\s+/);

  return (
    <Component
      ref={ref}
      aria-label={text}
      className={className}
      {...props}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-top"
        >
          <span
            className={`split-word inline-block ${isVisible ? 'is-visible' : ''}`}
            style={{
              transitionDelay: `${delayMs + idx * staggerMs}ms`,
            }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Component>
  );
}
