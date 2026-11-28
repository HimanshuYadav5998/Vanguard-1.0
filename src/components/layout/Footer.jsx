import React from 'react';
import aerialWebp480 from '../../assets/optimized/arena-aerial-480.webp';
import shieldLogo from '../../assets/vanguard-shield.svg';
import { SITE_CONFIG } from '../../content/site';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#101014] pt-14 pb-24 lg:pb-10">
      <div className="pointer-events-none absolute inset-0 opacity-15">
        <img
          src={aerialWebp480}
          width="480"
          height="334"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101014] via-[#101014]/85 to-[#101014]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#34343C] pb-10 lg:grid-cols-12">
          {/* Brand & Organiser Credits */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <img src={shieldLogo} alt="VANGUARD 1.0 emblem" width="44" height="46" className="h-11 w-11 object-contain" />
              <div>
                <p className="heading-card text-[#E7E7EA]">
                  VANGUARD <span className="text-[#FF4655]">1.0</span>
                </p>
                <p className="font-hud text-xs text-[#A8A8B2]">
                  {SITE_CONFIG.supportingTagline}
                </p>
              </div>
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#A8A8B2]">
              Organised by <span className="font-semibold text-[#E7E7EA]">{SITE_CONFIG.organisers}</span> at{' '}
              <span className="font-semibold text-[#E7E7EA]">{SITE_CONFIG.venue}</span>.
            </p>
            <p className="mt-2 font-mono text-xs tracking-[0.12em] text-[#A8A8B2]">
              {SITE_CONFIG.campaignLines.oneArena}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4">
            <p className="font-hud text-xs text-[#A8A8B2]">ARENA SECTORS</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-2">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="font-mono text-xs tracking-[0.12em] text-[#E7E7EA] uppercase transition-colors hover:text-[#FF6E7A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="lg:col-span-3">
            <p className="font-hud text-xs text-[#A8A8B2]">CHANNELS</p>
            <ul className="mt-4 space-y-2.5">
              {SITE_CONFIG.contact.socials.map((item) => (
                <li key={item.label} className="flex items-center justify-between text-sm">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#E7E7EA] hover:text-[#FF6E7A]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <>
                      <span className="font-mono text-[#E7E7EA]">{item.label}</span>
                      <span className="font-mono text-xs text-[#A8A8B2]">{item.handle}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Mandatory Riot Non-Affiliation Disclaimer */}
        <div className="mt-6 space-y-2 text-base text-[#A8A8B2]">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p className="text-[#E7E7EA]">{SITE_CONFIG.copyright}</p>
            <p className="font-mono text-xs text-[#A8A8B2]">
              {SITE_CONFIG.domain}
            </p>
          </div>
          <p className="text-sm text-[#A8A8B2]">{SITE_CONFIG.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
