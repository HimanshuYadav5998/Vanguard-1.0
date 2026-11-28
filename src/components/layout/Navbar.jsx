import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import shieldLogo from '../../assets/vanguard-shield.svg';
import { SITE_CONFIG } from '../../content/site';
import { RegisterButton } from '../ui/RegisterButton';

export function Navbar({ activeSection = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#34343C] bg-[#101014]/94 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
          {/* Brand Lockup */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#FF4655]"
          >
            <img
              src={shieldLogo}
              alt=""
              width="36"
              height="38"
              className="h-9 w-9 object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display-tactical text-xl font-black tracking-[0.06em] text-[#E7E7EA] sm:text-2xl">
                VANGUARD <span className="text-[#FF4655]">1.0</span>
              </span>
              <span className="font-hud text-[11px] tracking-[0.16em] text-[#A8A8B2]">
                ABES · ECO × AI DEV
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-3 lg:flex xl:gap-5">
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative inline-flex items-center gap-1.5 py-2 font-mono text-xs uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 ${
                    isActive ? 'font-semibold text-[#E7E7EA]' : 'text-[#A8A8B2] hover:text-[#E7E7EA]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`text-[#FF4655] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-75'
                    }`}
                  >
                    [
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="hud-blink h-1.5 w-1.5 bg-[#FF4655]"
                    />
                  )}
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`text-[#FF4655] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-75'
                    }`}
                  >
                    ]
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#FF4655]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <RegisterButton
                mode="primary"
                size="sm"
                className="whitespace-nowrap px-3.5 py-2 text-xs"
              />
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="chamfer-sm inline-flex h-10 w-10 items-center justify-center border border-[#34343C] bg-[#25252B] text-[#E7E7EA] transition-colors hover:border-[#FF4655] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#101014] px-6 pt-6 pb-24 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#34343C] pb-4">
            <div className="flex items-center gap-3">
              <img src={shieldLogo} alt="" width="32" height="34" className="h-8 w-8 object-contain" />
              <span className="font-display-tactical text-xl font-black text-[#E7E7EA]">
                VANGUARD <span className="text-[#FF4655]">1.0</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="chamfer-sm inline-flex h-10 w-10 items-center justify-center border border-[#34343C] bg-[#25252B] text-[#E7E7EA]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-2 py-6">
            {SITE_CONFIG.navLinks.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-[#34343C]/60 py-2.5 text-[#E7E7EA] transition-colors hover:text-[#FF6E7A]"
              >
                <span className="font-display-tactical text-2xl font-extrabold tracking-wide">
                  {link.label}
                </span>
                <span className="font-mono text-xs text-[#A8A8B2]">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="border-t border-[#34343C] pt-4">
            <p className="font-hud text-xs text-[#A8A8B2]">
              {SITE_CONFIG.organisers} · {SITE_CONFIG.venueShort}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
