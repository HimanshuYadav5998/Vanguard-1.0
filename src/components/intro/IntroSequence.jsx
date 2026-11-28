import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import aerialAvif480 from '../../assets/optimized/arena-aerial-480.avif';
import aerialAvif960 from '../../assets/optimized/arena-aerial-960.avif';
import aerialAvif1600 from '../../assets/optimized/arena-aerial-1600.avif';
import rooftopAvif480 from '../../assets/optimized/scene-rooftop-faceoff-480.avif';
import rooftopAvif960 from '../../assets/optimized/scene-rooftop-faceoff-960.avif';
import rooftopAvif1600 from '../../assets/optimized/scene-rooftop-faceoff-1600.avif';
import shieldLogo from '../../assets/vanguard-shield.svg';
import { SITE_CONFIG } from '../../content/site';

const SESSION_KEY = 'vanguard_intro_seen';

export const INTRO_TIMINGS = {
  // 0.0 - 1.2s aerial sync
  aerialStart: 0.0,
  aerialDuration: 1.25,
  syncBarStart: 0.05,
  syncBarDuration: 1.15,

  // 1.2 - 1.5s angular wipe
  wipeStart: 1.2,
  wipeDuration: 0.3,

  // 1.5 - 2.0s characters enter
  axiomBannerStart: 1.5,
  verdaBannerStart: 1.55,
  bannerDuration: 0.42,

  // 2.0 - 5.2s dialogue (AXIOM 2.0-3.2, VERDA 3.2-4.4, BOTH 4.4-5.2; beams extend during 4.4-5.2)
  axiomLineStart: 2.0,
  axiomTypeDuration: 0.7,
  verdaLineStart: 3.2,
  verdaTypeDuration: 0.7,
  bothLineStart: 4.4,
  bothTypeDuration: 0.7,
  beamsExtendStart: 4.4,
  beamsExtendDuration: 0.8,

  // 5.2 - 5.7s beams meet, flash, shockwave
  clashStart: 5.2,
  flashInDuration: 0.14,
  flashOutStart: 5.34,
  flashOutDuration: 0.36,
  shockwaveDuration: 0.5,

  // 5.7 - 6.5s logo lands, wipe reveals hero (total 6.5s)
  finaleStart: 5.7,
  finaleFadeDuration: 0.2,
  finaleLockupStart: 5.75,
  finaleLockupDuration: 0.28,
  revealWipeStart: 6.05,
  revealWipeDuration: 0.45,
};

function shouldSkipIntro() {
  if (typeof window === 'undefined') return true;
  if (window.sessionStorage.getItem(SESSION_KEY) === '1') return true;
  const hash = window.location.hash;
  if (hash && hash !== '#home') return true;
  return false;
}

export function IntroSequence({ onDone }) {
  const [visible, setVisible] = useState(() => !shouldSkipIntro());
  const [prefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [assetsReady, setAssetsReady] = useState(false);

  const rootRef = useRef(null);
  const tlRef = useRef(null);
  const finishedRef = useRef(false);
  const lineRefs = useRef([null, null, null]);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in private contexts
    }
    if (tlRef.current) tlRef.current.kill();
    setVisible(false);
    onDone?.();
  };

  useEffect(() => {
    if (!visible) {
      onDone?.();
      return;
    }

    let cancelled = false;
    if (prefersReduced) {
      setAssetsReady(true);
      const onKeyDown = (e) => {
        if (e.key === 'Escape') finishIntro();
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        cancelled = true;
        window.removeEventListener('keydown', onKeyDown);
      };
    }

    const w = window.innerWidth * Math.min(2, window.devicePixelRatio || 1);
    const srcs =
      w >= 1024
        ? [aerialAvif1600, rooftopAvif1600]
        : w >= 520
          ? [aerialAvif960, rooftopAvif960]
          : [aerialAvif480, rooftopAvif480];

    Promise.all(
      srcs.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = resolve;
            img.src = src;
          })
      )
    ).then(() => {
      if (!cancelled) setAssetsReady(true);
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') finishIntro();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, prefersReduced]);

  useGSAP(
    () => {
      if (!visible || !assetsReady || !rootRef.current) return;

      if (prefersReduced) {
        const tl = gsap.timeline({ onComplete: finishIntro });
        tl.fromTo(
          '.intro-reduced-logo',
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: 'power1.out' }
        ).to(rootRef.current, { opacity: 0, duration: 0.45, delay: 0.2, ease: 'power1.inOut' });
        tlRef.current = tl;
        return;
      }

      const T = INTRO_TIMINGS;
      const dialogueLines = SITE_CONFIG.introDialogue.map((d) => d.line);
      const typeState = { l0: 0, l1: 0, l2: 0 };
      const syncTyped = () => {
        const vals = [
          dialogueLines[0].slice(0, Math.floor(typeState.l0)),
          dialogueLines[1].slice(0, Math.floor(typeState.l1)),
          dialogueLines[2].slice(0, Math.floor(typeState.l2)),
        ];
        vals.forEach((txt, i) => {
          const el = lineRefs.current[i];
          if (el && el.textContent !== txt) el.textContent = txt || '\u00A0';
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        onComplete: finishIntro,
      });

      // 0.0 - 1.2s: Aerial sync
      tl.fromTo(
        '.intro-aerial-img',
        { scale: 1.03, opacity: 1 },
        { scale: 1.11, opacity: 1, duration: T.aerialDuration, ease: 'power1.inOut' },
        T.aerialStart
      )
        .fromTo(
          '.intro-sync-bar',
          { scaleX: 0 },
          { scaleX: 1, duration: T.syncBarDuration, ease: 'power1.inOut' },
          T.syncBarStart
        )
        // 1.2 - 1.5s: Diagonal angular wipe
        .fromTo(
          '.intro-rooftop-stage',
          { clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
          {
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            duration: T.wipeDuration,
            ease: 'power3.inOut',
          },
          T.wipeStart
        )
        .fromTo(
          '.intro-rooftop-img',
          { scale: 1.05 },
          { scale: 1.0, duration: 3.8, ease: 'power1.out' },
          T.wipeStart
        )
        // 1.5 - 2.0s: AXIOM & VERDA banners enter
        .fromTo(
          '.intro-axiom-banner',
          { x: -64, opacity: 0 },
          { x: 0, opacity: 1, duration: T.bannerDuration, ease: 'power3.out' },
          T.axiomBannerStart
        )
        .fromTo(
          '.intro-verda-banner',
          { x: 64, opacity: 0 },
          { x: 0, opacity: 1, duration: T.bannerDuration, ease: 'power3.out' },
          T.verdaBannerStart
        )
        // 2.0 - 3.2s: AXIOM speaks (0.7s type + 0.5s hold)
        .fromTo('.intro-dlg-0', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16 }, T.axiomLineStart)
        .to(
          typeState,
          { l0: dialogueLines[0].length, duration: T.axiomTypeDuration, ease: 'none', onUpdate: syncTyped },
          T.axiomLineStart + 0.04
        )
        // 3.2 - 4.4s: VERDA speaks (0.7s type + 0.5s hold)
        .fromTo('.intro-dlg-1', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16 }, T.verdaLineStart)
        .to(
          typeState,
          { l1: dialogueLines[1].length, duration: T.verdaTypeDuration, ease: 'none', onUpdate: syncTyped },
          T.verdaLineStart + 0.04
        )
        // 4.4 - 5.2s: BOTH speak (0.7s type) while beams extend toward center
        .fromTo('.intro-dlg-2', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16 }, T.bothLineStart)
        .to(
          typeState,
          { l2: dialogueLines[2].length, duration: T.bothTypeDuration, ease: 'none', onUpdate: syncTyped },
          T.bothLineStart + 0.04
        )
        .fromTo(
          '.intro-streak-cyan',
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.9, duration: T.beamsExtendDuration, ease: 'power2.in' },
          T.beamsExtendStart
        )
        .fromTo(
          '.intro-streak-green',
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.9, duration: T.beamsExtendDuration, ease: 'power2.in' },
          T.beamsExtendStart
        )
        .fromTo(
          '.intro-beam-glow',
          { opacity: 0.1, scale: 0.7 },
          { opacity: 0.95, scale: 1.12, duration: T.beamsExtendDuration },
          T.beamsExtendStart
        )
        // 5.2 - 5.7s: Beams meet, white flash, shockwave
        .fromTo(
          '.intro-shockwave',
          { scale: 0.2, opacity: 0.95 },
          { scale: 2.5, opacity: 0, duration: T.shockwaveDuration, ease: 'power2.out' },
          T.clashStart
        )
        .fromTo(
          '.intro-flash',
          { opacity: 0 },
          { opacity: 0.92, duration: T.flashInDuration, ease: 'power2.in' },
          T.clashStart
        )
        .to('.intro-flash', { opacity: 0, duration: T.flashOutDuration, ease: 'power2.out' }, T.flashOutStart)
        // 5.7 - 6.5s: Logo lands, wipe reveals hero
        .fromTo('.intro-finale', { opacity: 0 }, { opacity: 1, duration: T.finaleFadeDuration }, T.finaleStart)
        .fromTo(
          '.intro-finale-lockup',
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, duration: T.finaleLockupDuration, ease: 'power3.out' },
          T.finaleLockupStart
        )
        .to(
          rootRef.current,
          {
            clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
            duration: T.revealWipeDuration,
            ease: 'power3.inOut',
          },
          T.revealWipeStart
        );

      tlRef.current = tl;
      if (typeof window !== 'undefined') {
        window.__VANGUARD_INTRO_DURATION__ = Number(tl.duration().toFixed(3));
      }
      if (rootRef.current) {
        rootRef.current.dataset.duration = String(Number(tl.duration().toFixed(3)));
      }
    },
    { scope: rootRef, dependencies: [visible, assetsReady] }
  );

  if (!visible) return null;

  return (
    <div
      id="intro"
      ref={rootRef}
      role="dialog"
      aria-label="VANGUARD 1.0 Entry Sequence"
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
      className="fixed inset-0 z-[100] overflow-hidden bg-[#101014] select-none"
    >
      <button
        type="button"
        onClick={finishIntro}
        className="chamfer-btn fixed top-5 right-5 z-[120] border border-[#34343C] bg-[#101014]/95 px-4 py-2 font-mono text-xs tracking-[0.18em] text-[#E7E7EA] uppercase transition-colors hover:border-[#FF4655] hover:text-[#FF6E7A]"
      >
        SKIP <span className="ml-1.5 text-[#A8A8B2]">[ESC]</span>
      </button>

      {prefersReduced ? (
        <div className="intro-reduced-logo pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center opacity-0">
          <img src={shieldLogo} alt="" width="96" height="100" className="h-24 w-24 object-contain" />
          <p className="font-display-tactical mt-4 text-5xl font-black tracking-wider text-[#E7E7EA]">
            VANGUARD <span className="text-[#FF4655]">1.0</span>
          </p>
        </div>
      ) : (
        <>
          <div className="absolute inset-0">
            <img
              src={aerialAvif1600}
              srcSet={`${aerialAvif480} 480w, ${aerialAvif960} 960w, ${aerialAvif1600} 1600w`}
              sizes="100vw"
              width="1600"
              height="1115"
              alt="Aerial view of ABES Engineering College arena"
              className="intro-aerial-img h-full w-full object-cover object-center will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-[#101014]/45 to-[#101014]/75" />

            <div className="absolute inset-x-0 bottom-12 mx-auto max-w-2xl px-6">
              <div className="mb-2 flex items-center justify-between font-mono text-xs tracking-[0.16em] text-[#E7E7EA]">
                <span>// SYNCING ARENA… ABES ENGINEERING COLLEGE</span>
                <span className="text-[#FF6E7A]">SECTOR 01</span>
              </div>
              <div className="h-[2px] w-full bg-[#34343C]">
                <div className="intro-sync-bar h-full w-full origin-left bg-[#FF4655]" />
              </div>
            </div>
          </div>

          <div
            className="intro-rooftop-stage absolute inset-0"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
          >
            <img
              src={rooftopAvif1600}
              srcSet={`${rooftopAvif480} 480w, ${rooftopAvif960} 960w, ${rooftopAvif1600} 1600w`}
              sizes="100vw"
              width="1600"
              height="900"
              alt="AXIOM and VERDA overlooking the arena"
              className="intro-rooftop-img h-full w-full object-cover object-[52%_32%] will-change-transform md:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#101014]/75 via-[#101014]/25 to-[#101014]/92" />

            <div className="intro-streak-cyan pointer-events-none absolute top-[40%] left-0 h-[1.5px] w-[48%] origin-left bg-gradient-to-r from-[#36D6E7] via-[#36D6E7]/70 to-transparent opacity-0" />
            <div className="intro-streak-green pointer-events-none absolute top-[40%] right-0 h-[1.5px] w-[48%] origin-right bg-gradient-to-l from-[#7CFF4F] via-[#7CFF4F]/70 to-transparent opacity-0" />

            <div className="intro-beam-glow pointer-events-none absolute top-[40%] left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(231,231,234,0.85)_0%,rgba(54,214,231,0.35)_38%,rgba(124,255,79,0.22)_65%,transparent_80%)] opacity-0" />
            <div className="intro-shockwave pointer-events-none absolute top-[40%] left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#E7E7EA]/80 opacity-0" />

            <div className="pointer-events-none absolute top-16 right-4 left-4 mx-auto flex max-w-6xl items-start justify-between gap-3 sm:top-20 sm:px-6">
              <div className="intro-axiom-banner chamfer-sm border-l-4 border-[#36D6E7] bg-[#101014]/94 px-3.5 py-2 sm:px-5 sm:py-3">
                <p className="font-mono text-xs tracking-[0.18em] text-[#36D6E7]">
                  UNIT 01 // TECH
                </p>
                <p className="font-display-tactical text-2xl font-black text-[#E7E7EA] sm:text-3xl">
                  AXIOM
                </p>
              </div>

              <div className="intro-verda-banner chamfer-sm border-r-4 border-[#7CFF4F] bg-[#101014]/94 px-3.5 py-2 text-right sm:px-5 sm:py-3">
                <p className="font-mono text-xs tracking-[0.18em] text-[#7CFF4F]">
                  UNIT 02 // NATURE
                </p>
                <p className="font-display-tactical text-2xl font-black text-[#E7E7EA] sm:text-3xl">
                  VERDA
                </p>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-6 mx-auto flex max-w-2xl flex-col gap-2 px-4 sm:bottom-10 sm:px-6">
              {SITE_CONFIG.introDialogue.map((item, idx) => {
                const borderClass =
                  item.accent === 'cyan'
                    ? 'border-l-2 border-[#36D6E7]'
                    : item.accent === 'green'
                      ? 'border-l-2 border-[#7CFF4F]'
                      : 'border-l-2 border-[#FF4655]';
                const speakerColor =
                  item.accent === 'cyan'
                    ? 'text-[#36D6E7]'
                    : item.accent === 'green'
                      ? 'text-[#7CFF4F]'
                      : 'text-[#FF6E7A]';

                return (
                  <div
                    key={item.speaker}
                    className={`intro-dlg-${idx} chamfer-sm ${borderClass} bg-[#101014]/94 px-4 py-2.5 opacity-0`}
                  >
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                      <span className={`font-mono text-xs font-semibold tracking-[0.16em] ${speakerColor}`}>
                        {item.speaker}:
                      </span>
                      <span
                        ref={(el) => {
                          lineRefs.current[idx] = el;
                        }}
                        className="font-sans text-base font-medium text-[#E7E7EA]"
                      >
                        {'\u00A0'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="intro-flash pointer-events-none absolute inset-0 bg-[#E7E7EA] opacity-0" />

          <div className="intro-finale pointer-events-none absolute inset-0 flex items-center justify-center bg-[#101014] opacity-0">
            <div
              aria-hidden="true"
              className="absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(168,40,48,0.28)_0%,transparent_70%)]"
            />
            <div className="intro-finale-lockup relative flex flex-col items-center text-center">
              <img src={shieldLogo} alt="" width="112" height="117" className="h-24 w-24 object-contain sm:h-28 sm:w-28" />
              <p className="font-display-tactical mt-4 text-4xl font-black tracking-[0.08em] text-[#E7E7EA] sm:text-6xl">
                VANGUARD <span className="text-[#FF4655]">1.0</span>
              </p>
              <p className="font-hud mt-2 text-xs text-[#A8A8B2]">
                {SITE_CONFIG.supportingTagline}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
