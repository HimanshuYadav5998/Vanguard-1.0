import React, { useEffect, useRef, useState } from 'react';

const VARIANT_CLASSES = {
  up: 'reveal-up',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
  wipe: 'reveal-wipe',
  blur: 'reveal-blur',
};

const DELAY_CLASSES = {
  0: '',
  100: 'delay-100',
  200: 'delay-200',
  300: 'delay-300',
  400: 'delay-400',
  500: 'delay-500',
};

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  as = 'div',
  className = '',
  ...props
}) {
  const Component = as;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (typeof window.IntersectionObserver === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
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
        rootMargin: '0px 0px -50px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.up;
  const delayClass = DELAY_CLASSES[delay] || '';
  const visibleClass = isVisible ? 'is-visible' : '';

  return (
    <Component
      ref={ref}
      className={`${variantClass} ${delayClass} ${visibleClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
