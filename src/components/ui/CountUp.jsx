import React, { useEffect, useRef, useState } from 'react';

function parseNumericValue(raw) {
  const str = String(raw);
  const match = str.match(/^(.*?)(\d[\d,]*)(.*)$/);
  if (!match) return null;

  const [, prefix, numStr, suffix] = match;
  const target = parseInt(numStr.replace(/,/g, ''), 10);
  if (Number.isNaN(target)) return null;

  const hasCommas = numStr.includes(',');
  const padLength = !hasCommas && numStr.startsWith('0') ? numStr.length : 0;

  return { prefix, target, suffix, hasCommas, padLength };
}

function formatNumber(n, { hasCommas, padLength }) {
  if (hasCommas) return n.toLocaleString('en-US');
  if (padLength > 0) return String(n).padStart(padLength, '0');
  return String(n);
}

export function CountUp({ value, duration = 700 }) {
  const parsed = parseNumericValue(value);
  const ref = useRef(null);
  const [display, setDisplay] = useState(() => String(value));
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!parsed) {
      setDisplay(String(value));
      return;
    }

    if (
      typeof window === 'undefined' ||
      typeof window.IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(String(value));
      return;
    }

    const el = ref.current;
    if (!el || hasAnimatedRef.current) return;

    let rafId = null;

    const startAnimation = () => {
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        // Sharp tactical ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(eased * parsed.target);
        setDisplay(`${parsed.prefix}${formatNumber(current, parsed)}${parsed.suffix}`);

        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.unobserve(el);
            startAnimation();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [value, duration]);

  return <span ref={ref}>{display}</span>;
}
