import React from 'react';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { SITE_CONFIG, UNSTOP_URL } from '../../content/site';
import { Button } from './Button';

export function RegisterButton({
  mode = 'primary', // 'primary' uses primaryCta when UNSTOP_URL is empty; 'squad' stays disabled until UNSTOP_URL is set
  label,
  size = 'md',
  className = '',
  showIcon = true,
}) {
  const hasUnstop = Boolean(UNSTOP_URL);

  if (hasUnstop) {
    return (
      <Button
        as="a"
        href={UNSTOP_URL}
        target="_blank"
        rel="noopener noreferrer"
        variant="primary"
        size={size}
        className={`whitespace-nowrap ${className}`}
      >
        <span>{label || SITE_CONFIG.cta.unstopActive}</span>
        {showIcon && <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
      </Button>
    );
  }

  if (mode === 'squad') {
    return (
      <Button
        type="button"
        variant="disabled"
        size={size}
        disabled
        aria-disabled="true"
        className={`whitespace-nowrap ${className}`}
        title="Registration opens soon on Unstop"
      >
        {showIcon && <Lock className="h-3.5 w-3.5 shrink-0 text-[#A8A8B2]" aria-hidden="true" />}
        <span>{SITE_CONFIG.cta.registerDisabled}</span>
      </Button>
    );
  }

  const { primaryCta } = SITE_CONFIG;
  return (
    <Button
      as="a"
      href={primaryCta.href}
      target={primaryCta.external ? '_blank' : undefined}
      rel={primaryCta.external ? 'noopener noreferrer' : undefined}
      aria-label={primaryCta.ariaLabel}
      variant="primary"
      size={size}
      className={`whitespace-nowrap ${className}`}
    >
      <span>{label || primaryCta.label}</span>
      {showIcon && <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </Button>
  );
}
