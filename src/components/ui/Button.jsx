import React, { useRef } from 'react';

export function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  magnetic = false,
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}) {
  const Component = as;
  const elRef = useRef(null);
  const canMagnetRef = useRef(null);

  const isMagnetic =
    magnetic && variant !== 'disabled' && !props.disabled;

  const checkCanMagnet = () => {
    if (canMagnetRef.current !== null) return canMagnetRef.current;
    if (typeof window === 'undefined') return false;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    canMagnetRef.current = fine && !reduced;
    return canMagnetRef.current;
  };

  const handleMouseMove = (e) => {
    onMouseMove?.(e);
    if (!isMagnetic || !checkCanMagnet()) return;
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = (e) => {
    onMouseLeave?.(e);
    if (!isMagnetic) return;
    const el = elRef.current;
    if (el) el.style.transform = '';
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs tracking-[0.14em]',
    md: 'px-6 py-3.5 text-sm tracking-[0.16em]',
    lg: 'px-8 py-4 text-sm tracking-[0.18em]',
  };

  const variantClasses = {
    // Hot #FF4655 small accent CTA with #101014 text (WCAG AA 6.15:1)
    primary:
      'bg-[#FF4655] text-[#101014] font-semibold hover:bg-[#ff5f6c] active:bg-[#e03a48]',
    // Sampled logo crimson #A82830 for secondary brand surface (WCAG AA 5.37:1 with #E7E7EA)
    crimson:
      'bg-[#A82830] text-[#E7E7EA] font-semibold hover:bg-[#b83039]',
    // Outlined tactical gunmetal button
    outline:
      'bg-[#17171D]/85 text-[#E7E7EA] border border-[#34343C] hover:border-[#FF4655] hover:text-white',
    // Disabled state for unopened Unstop registration
    disabled:
      'bg-[#25252B] text-[#9A9AA3] border border-[#34343C] cursor-not-allowed',
  };

  return (
    <Component
      ref={elRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`chamfer-btn relative inline-flex items-center justify-center gap-2.5 font-mono uppercase focus-visible:outline-2 focus-visible:outline-[#FF4655] focus-visible:outline-offset-2 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
