import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ModuleId } from '../types';

type PenguinMood = 'idle' | 'walk' | 'climb' | 'grab' | 'peek' | 'clicked' | 'battle';
type PenguinScene = 'normal' | 'juice' | 'sunbed' | 'laptop' | 'mobile' | 'jailer';
type CornerId = 'bottom-left' | 'bottom-right' | 'top-right' | 'top-left';

interface BuddyBotProps {
  activeModule: ModuleId;
  activeDistroId: string;
  darkMode: boolean;
}

const CLICK_PHRASES = [
  'Hi!',
  'Hello!',
  "How's your day?",
  'Tiger ka Hukum!',
  'sudo make me a sandwich!',
  "There's no place like ~/",
  'apt, dnf, pacman, zypper — I speak them all!',
  'systemctl restart penguin.service!',
  "grep -rn 'fish' /ocean/linux!",
];

const LIVELY_SCENES: PenguinScene[] = ['juice', 'sunbed', 'laptop', 'mobile', 'jailer', 'normal'];

const DISTRO_LINES: Record<string, string> = {
  ubuntu: 'Ubuntu APT gear equipped!',
  fedora: 'Fedora hat on! DNF ready!',
  debian: 'Debian stealth mode!',
  arch: 'I use Arch btw! Cool shades on!',
  mint: 'Fresh Linux Mint leaf!',
  popos: 'Pop!_OS visor locked in!',
  opensuse: 'openSUSE Zypper goggles!',
  manjaro: 'Manjaro emerald gear!',
};

const MODULE_LINES: Partial<Record<ModuleId, string>> = {
  dashboard: 'Back to Dashboard corner!',
  commands: 'Sneaking into Command Generator!',
  packages: 'Ready to bundle apps in Package Finder!',
  errors: 'Debugging mode in Error Decoder!',
  drivers: 'Checking Driver Matrix!',
  learning: 'Study corner in Learning Center!',
  community: 'Visiting Community KB!',
  about: 'Checking out Gowtham TB’s About page!',
};

const CORNER_ORDER: CornerId[] = ['bottom-left', 'bottom-right', 'top-right', 'top-left'];

function getCornerCoords(corner: CornerId): { x: number; y: number } {
  if (typeof window === 'undefined') return { x: 20, y: 520 };
  const w = window.innerWidth;
  const h = window.innerHeight;
  const padX = 16;
  const padY = 14;
  const botW = 84;
  const botH = 82;
  const leftBound = w >= 1024 ? 268 : padX;

  switch (corner) {
    case 'bottom-left':
      return { x: leftBound, y: h - botH - padY };
    case 'bottom-right':
      return { x: w - botW - padX, y: h - botH - padY };
    case 'top-right':
      return { x: w - botW - padX, y: 66 };
    case 'top-left':
      return { x: leftBound, y: 66 };
  }
}

function getEdgeMode(from: CornerId, to: CornerId): 'walk' | 'climb' | 'grab' {
  if (from === 'bottom-left' && to === 'bottom-right') return 'walk';
  if (from === 'bottom-right' && to === 'top-right') return 'climb';
  if (from === 'top-right' && to === 'top-left') return 'grab';
  return 'climb';
}

export function BuddyBot({ activeModule, activeDistroId, darkMode }: BuddyBotProps) {
  const [corner, setCorner] = useState<CornerId>('bottom-left');
  const [pos, setPos] = useState<{ x: number; y: number }>(() => getCornerCoords('bottom-left'));
  const [mood, setMood] = useState<PenguinMood>('idle');
  const [scene, setScene] = useState<PenguinScene>('normal');
  const [facingRight, setFacingRight] = useState(true);
  const [minimized, setMinimized] = useState(false);
  const [speech, setSpeech] = useState<string | null>(null);

  // Dragon Villain + Weapon + Binary Glitch state (resets ONLY on page reload / new tab)
  const [dragonActive, setDragonActive] = useState(false);
  const [dragonDefeated, setDragonDefeated] = useState(false);
  const [dragonHp, setDragonHp] = useState(3);
  const [dragonHitAnim, setDragonHitAnim] = useState(false);
  const [laserKey, setLaserKey] = useState<number | null>(null);
  const [binaryGlitch, setBinaryGlitch] = useState(false);

  const phraseIdxRef = useRef(0);
  const sceneIdxRef = useRef(0);
  const cornerIdxRef = useRef(0);
  const dragonDefeatedRef = useRef(false);
  const speechTimerRef = useRef<number | null>(null);
  const moodTimerRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const isMovingRef = useRef(false);
  const isFirstMount = useRef(true);
  const prevDistro = useRef(activeDistroId);
  const prevDark = useRef(darkMode);
  const prevModule = useRef(activeModule);

  const say = (text: string, ms = 2500) => {
    setSpeech(text);
    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
    speechTimerRef.current = window.setTimeout(() => setSpeech(null), ms);
  };

  const triggerMood = (nextMood: PenguinMood, durationMs = 650) => {
    setMood(nextMood);
    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    moodTimerRef.current = window.setTimeout(() => {
      if (!isMovingRef.current) setMood((curr) => (curr === 'battle' ? 'battle' : 'idle'));
    }, durationMs);
  };

  const startDragonBattle = () => {
    if (dragonDefeatedRef.current || dragonActive || binaryGlitch) return;
    setCorner('bottom-left');
    setPos(getCornerCoords('bottom-left'));
    setFacingRight(true);
    setScene('normal');
    setMood('battle');
    setDragonHp(3);
    setDragonActive(true);
    setBinaryGlitch(false);
    say('Dragon appeared! Click Dragon or me to SHOOT!', 4000);
  };

  const handleShootDragon = () => {
    if (!dragonActive || binaryGlitch) return;
    setLaserKey(Date.now());
    setDragonHitAnim(true);
    window.setTimeout(() => setDragonHitAnim(false), 360);
    window.setTimeout(() => setLaserKey(null), 340);

    setDragonHp((prev) => {
      const next = prev - 1;
      if (next <= 0) {
        dragonDefeatedRef.current = true;
        setDragonDefeated(true);
        // Dragon unleashes binary glitch on computer before vanishing permanently for this tab load
        say('01010101 DRAGON BINARY GLITCH!!', 2600);
        window.setTimeout(() => {
          setBinaryGlitch(true);
          window.setTimeout(() => {
            setBinaryGlitch(false);
            setDragonActive(false);
            setScene('jailer');
            triggerMood('clicked', 1400);
            say('Tiger ka Hukum!', 3400);
          }, 2600);
        }, 280);
        return 0;
      }
      say(`Direct hit! Dragon HP: ${next}/3 — Shoot again!`, 2000);
      return next;
    });
  };

  // Smoothly animate along the outer perimeter edge between corners
  const travelToNextCorner = () => {
    if (isMovingRef.current || dragonActive || binaryGlitch) return;
    const fromCorner = CORNER_ORDER[cornerIdxRef.current];
    const nextIdx = (cornerIdxRef.current + 1) % CORNER_ORDER.length;
    const toCorner = CORNER_ORDER[nextIdx];
    const edgeMode = getEdgeMode(fromCorner, toCorner);

    const start = getCornerCoords(fromCorner);
    const end = getCornerCoords(toCorner);
    const durationMs = edgeMode === 'climb' ? 3200 : 3800;
    const t0 = performance.now();

    isMovingRef.current = true;
    setScene('normal');
    setMood(edgeMode);
    setFacingRight(end.x >= start.x);

    const step = (now: number) => {
      const progress = Math.min(1, (now - t0) / durationMs);
      const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      setPos({
        x: start.x + (end.x - start.x) * eased,
        y: start.y + (end.y - start.y) * eased,
      });

      if (progress < 1) {
        animFrameRef.current = window.requestAnimationFrame(step);
      } else {
        isMovingRef.current = false;
        cornerIdxRef.current = nextIdx;
        setCorner(toCorner);
        setFacingRight(toCorner.endsWith('left'));

        // Spawn the Dragon once when the penguin comes down again to the starting point (bottom-left)
        if (toCorner === 'bottom-left' && !dragonDefeatedRef.current) {
          startDragonBattle();
          return;
        }

        setMood('idle');
        sceneIdxRef.current = (sceneIdxRef.current + 1) % LIVELY_SCENES.length;
        const nextScene = LIVELY_SCENES[sceneIdxRef.current];
        setScene(nextScene);
        if (nextScene === 'jailer') {
          say('Tiger ka Hukum!', 2800);
        }
      }
    };

    animFrameRef.current = window.requestAnimationFrame(step);
  };

  // Perimeter corner loop scheduler
  useEffect(() => {
    if (minimized) return;
    const loop = window.setInterval(() => {
      travelToNextCorner();
    }, 8000);

    return () => {
      window.clearInterval(loop);
      if (animFrameRef.current) window.cancelAnimationFrame(animFrameRef.current);
      isMovingRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minimized, dragonActive, binaryGlitch]);

  // Sync corner position on window resize (changing display)
  useEffect(() => {
    let resizeDebounce: number | null = null;
    const onResize = () => {
      if (!isMovingRef.current) {
        setPos(getCornerCoords(corner));
      }
      if (resizeDebounce) window.clearTimeout(resizeDebounce);
      resizeDebounce = window.setTimeout(() => {
        if (!minimized && !dragonActive) {
          triggerMood('peek', 600);
          say('Display resized! Adjusting my corner!', 2000);
        }
      }, 300);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (resizeDebounce) window.clearTimeout(resizeDebounce);
    };
  }, [corner, minimized, dragonActive]);

  // React ONLY to specific user actions
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (prevModule.current !== activeModule) {
      prevModule.current = activeModule;
      if (!minimized && !dragonActive) {
        triggerMood('peek', 650);
        const line = MODULE_LINES[activeModule];
        if (line) say(line, 2200);
      }
    }
  }, [activeModule, minimized, dragonActive]);

  useEffect(() => {
    if (prevDark.current !== darkMode) {
      prevDark.current = darkMode;
      if (!minimized && !dragonActive) {
        triggerMood('clicked', 700);
        say(darkMode ? 'Dark mode! Night-stealth mask on!' : 'Light mode! Cool sunglasses on!', 2400);
      }
    }
  }, [darkMode, minimized, dragonActive]);

  useEffect(() => {
    if (prevDistro.current !== activeDistroId) {
      prevDistro.current = activeDistroId;
      if (!minimized && !dragonActive) {
        triggerMood('clicked', 700);
        say(DISTRO_LINES[activeDistroId] || `Switched to ${activeDistroId}!`, 2400);
      }
    }
  }, [activeDistroId, minimized, dragonActive]);

  useEffect(() => {
    const onScroll = () => {
      if (minimized || isMovingRef.current || dragonActive) return;
      triggerMood('peek', 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [minimized, dragonActive]);

  const handlePenguinClick = () => {
    if (dragonActive) {
      handleShootDragon();
      return;
    }
    const phrase = CLICK_PHRASES[phraseIdxRef.current % CLICK_PHRASES.length];
    phraseIdxRef.current += 1;
    say(phrase, 3000);

    if (phrase === 'Tiger ka Hukum!') {
      setScene('jailer');
    } else {
      sceneIdxRef.current = (sceneIdxRef.current + 1) % LIVELY_SCENES.length;
      const nextScene = LIVELY_SCENES[sceneIdxRef.current];
      setScene(nextScene);
      if (nextScene === 'jailer') {
        say('Tiger ka Hukum!', 3000);
      }
    }
    window.setTimeout(() => triggerMood('clicked', 700), 80);
  };

  if (minimized) {
    return (
      <button
        type="button"
        data-penguin-root="true"
        onClick={() => {
          setMinimized(false);
          triggerMood('peek', 550);
          say('Hi! Sneaking back to the corner!', 2200);
        }}
        className="fixed bottom-4 left-4 lg:left-72 z-[60] inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-emerald-500 bg-neutral-950 text-emerald-400 shadow-lg transition hover:scale-110 cursor-pointer"
        title="Show penguin"
        aria-label="Show penguin"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
      </button>
    );
  }

  const animClass =
    mood === 'clicked'
      ? 'animate-buddy-hop'
      : mood === 'walk'
      ? 'animate-penguin-walk'
      : mood === 'climb'
      ? 'animate-penguin-climb'
      : mood === 'grab'
      ? 'animate-penguin-grab'
      : mood === 'peek'
      ? 'animate-buddy-bob'
      : '';

  const isTopCorner = corner.startsWith('top-') || mood === 'grab';
  const isRightCorner = corner.endsWith('right');
  const isJailer = scene === 'jailer' && (mood === 'idle' || mood === 'clicked') && !dragonActive;
  const showFaceSunglasses =
    !isJailer &&
    (dragonActive ||
      scene === 'sunbed' ||
      !darkMode ||
      activeDistroId === 'arch' ||
      activeDistroId === 'manjaro' ||
      activeDistroId === 'ubuntu');
  const showStealthMask = !isJailer && (darkMode || activeDistroId === 'debian');

  return (
    <>
      {/* Binary Glitch Computer Overlay when Dragon is defeated */}
      {binaryGlitch && (
        <div
          data-binary-glitch="true"
          className="animate-binary-glitch pointer-events-none fixed inset-0 z-[70] flex flex-col items-center justify-center bg-neutral-950/85 font-mono text-emerald-400 backdrop-blur-[2px]"
        >
          <div className="rounded-2xl border-2 border-emerald-500 bg-black/95 px-6 py-5 text-center shadow-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-red-500">
              DRAGON MELTDOWN • BINARY OVERLOAD
            </p>
            <p className="mt-2 text-lg font-extrabold tracking-wider text-emerald-400 sm:text-2xl">
              01001100 01001001 01001110 01010101 01011000
            </p>
            <p className="mt-1 text-xs text-emerald-200">
              01010100 10101010 — Rebooting virtual stage...
            </p>
          </div>
        </div>
      )}

      {/* Flying Emerald Binary Laser Bolt during Dragon Shootout */}
      {laserKey !== null && (
        <div
          key={laserKey}
          className="animate-laser-bolt pointer-events-none fixed bottom-12 left-72 z-[65] flex items-center gap-1"
        >
          <span className="h-2 w-12 rounded-full bg-emerald-400 shadow-[0_0_12px_#22c55e]" />
          <span className="font-mono text-[10px] font-extrabold text-emerald-300">0101&gt;</span>
        </div>
      )}

      {/* STAGE 4 VILLAIN DRAGON (Opposite bottom-right corner) */}
      {dragonActive && !binaryGlitch && (
        <div
          data-dragon-boss="true"
          className="fixed bottom-3 right-4 z-[62] flex flex-col items-center select-none"
        >
          <div className="mb-1 flex items-center gap-1.5 rounded-full border border-red-500 bg-neutral-950 px-2.5 py-0.5 text-[10px] font-extrabold text-red-400 shadow">
            <span>DRAGON BOSS</span>
            <span className="text-emerald-400">HP {dragonHp}/3</span>
          </div>
          <button
            type="button"
            onClick={handleShootDragon}
            aria-label="Shoot Dragon Villain"
            title="Click to shoot the Dragon!"
            className={`cursor-pointer focus:outline-none transition-transform hover:scale-105 ${
              dragonHitAnim ? 'animate-dragon-hit' : 'animate-dragon-hover'
            }`}
          >
            <svg width="92" height="86" viewBox="0 0 96 90" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Dragon Wings */}
              <path d="M56 38 L88 14 L82 42 L68 46 Z" fill="#0A0F0D" stroke="#EF4444" strokeWidth="2.2" />
              <path d="M60 36 L82 22 L76 40" stroke="#16A34A" strokeWidth="1.5" />
              {/* Dragon Tail */}
              <path d="M62 66 Q84 72 90 54 L84 52" stroke="#0A0F0D" strokeWidth="5" strokeLinecap="round" fill="none" />
              <polygon points="88,48 95,55 86,58" fill="#EF4444" />
              {/* Dragon Body */}
              <ellipse cx="48" cy="56" rx="20" ry="18" fill="#0A0F0D" stroke="#EF4444" strokeWidth="2.4" />
              <ellipse cx="44" cy="58" rx="11" ry="12" fill="#16A34A" opacity="0.85" />
              {/* Dragon Head & Horns */}
              <path d="M40 24 L46 8 L52 22 Z" fill="#EF4444" stroke="#0A0F0D" strokeWidth="1.5" />
              <path d="M28 24 L26 10 L36 22 Z" fill="#EF4444" stroke="#0A0F0D" strokeWidth="1.5" />
              <rect x="18" y="22" width="32" height="22" rx="9" fill="#0A0F0D" stroke="#EF4444" strokeWidth="2.2" />
              {/* Glowing Red Eye */}
              <circle cx="30" cy="31" r="3.5" fill="#EF4444" />
              <circle cx="29" cy="30" r="1.2" fill="#FFFFFF" />
              {/* Mini Fire / Binary Breath */}
              <path d="M18 36 L6 33 L10 40 Z" fill="#EF4444" />
              <text x="1" y="29" fill="#4ADE80" fontSize="8" fontFamily="monospace" fontWeight="bold">
                01
              </text>
              {/* Claws */}
              <ellipse cx="36" cy="75" rx="7" ry="3.5" fill="#EF4444" stroke="#0A0F0D" strokeWidth="1.5" />
              <ellipse cx="58" cy="75" rx="7" ry="3.5" fill="#EF4444" stroke="#0A0F0D" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      )}

      {/* PENGUIN COMPANION */}
      <div
        data-penguin-root="true"
        data-corner={corner}
        data-mood={mood}
        data-scene={scene}
        data-dragon={dragonActive ? 'active' : 'none'}
        data-distro={activeDistroId}
        data-theme={darkMode ? 'dark' : 'light'}
        className="pointer-events-none fixed left-0 top-0 z-[60] select-none"
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      >
        <div className="pointer-events-auto relative flex flex-col items-center">
          {/* Speech Bubble positioned cleanly inward from the corner */}
          {speech && (
            <div
              className={`animate-toast-info absolute z-10 w-56 rounded-2xl border-2 border-emerald-500 bg-neutral-950 px-3 py-2 text-[11px] font-semibold leading-snug text-white shadow-xl ${
                isTopCorner ? 'top-full mt-2' : 'bottom-full mb-2'
              } ${isRightCorner ? 'right-0' : 'left-0'}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className={speech === 'Tiger ka Hukum!' ? 'font-extrabold text-emerald-400' : 'text-emerald-50'}>
                  {speech}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSpeech(null);
                  }}
                  className="shrink-0 text-neutral-400 hover:text-white cursor-pointer"
                  aria-label="Close penguin message"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}

          <div className="group relative flex items-center">
            <button
              type="button"
              onClick={handlePenguinClick}
              aria-label="Linux Penguin Companion"
              title={dragonActive ? 'Click to shoot the Dragon!' : 'Click me!'}
              className={`relative flex flex-col items-center cursor-pointer focus:outline-none transition-transform hover:scale-105 ${animClass}`}
            >
              <svg
                width="84"
                height="80"
                viewBox="0 0 88 84"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`drop-shadow-md transition-transform duration-300 ${
                  facingRight ? 'scale-x-100' : '-scale-x-100'
                }`}
              >
                {/* GRAB RAIL PROP */}
                {mood === 'grab' && (
                  <g>
                    <line x1="2" y1="6" x2="84" y2="6" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
                    <circle cx="24" cy="6" r="3" fill="#0A0F0D" stroke="#4ADE80" strokeWidth="1.5" />
                    <circle cx="52" cy="6" r="3" fill="#0A0F0D" stroke="#4ADE80" strokeWidth="1.5" />
                  </g>
                )}

                {/* CLIMBING ROPE / LADDER PROP */}
                {mood === 'climb' && (
                  <g>
                    <line x1="68" y1="2" x2="68" y2="82" stroke="#16A34A" strokeWidth="3" strokeDasharray="5 3" />
                    <line x1="62" y1="18" x2="74" y2="18" stroke="#0A0F0D" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="62" y1="36" x2="74" y2="36" stroke="#0A0F0D" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="62" y1="54" x2="74" y2="54" stroke="#0A0F0D" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="62" y1="72" x2="74" y2="72" stroke="#0A0F0D" strokeWidth="2.5" strokeLinecap="round" />
                  </g>
                )}

                {/* SUNBED PROP */}
                {scene === 'sunbed' && mood === 'idle' && !dragonActive && (
                  <g>
                    <path d="M8 52 L24 66 L74 66 L78 60" stroke="#0A0F0D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10 51 L25 63 L72 63" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="26" y1="66" x2="22" y2="77" stroke="#0A0F0D" strokeWidth="3" strokeLinecap="round" />
                    <line x1="66" y1="66" x2="70" y2="77" stroke="#0A0F0D" strokeWidth="3" strokeLinecap="round" />
                    <line x1="12" y1="66" x2="12" y2="22" stroke="#0A0F0D" strokeWidth="2.2" />
                    <path d="M2 24 Q12 12 24 24 Z" fill="#16A34A" stroke="#0A0F0D" strokeWidth="1.6" />
                  </g>
                )}

                {/* Distro Hats */}
                {activeDistroId === 'fedora' && (
                  <g>
                    <ellipse cx="38" cy="17" rx="18" ry="3.5" fill="#0A0F0D" stroke="#16A34A" strokeWidth="1.6" />
                    <path d="M26 17 L29 7 L47 7 L50 17 Z" fill="#0A0F0D" stroke="#16A34A" strokeWidth="1.6" />
                    <rect x="28" y="13.5" width="20" height="2.6" fill="#16A34A" />
                  </g>
                )}
                {activeDistroId === 'mint' && (
                  <g>
                    <path d="M38 14 C38 7, 47 5, 48 11 C44 13, 41 14, 38 14 Z" fill="#22C55E" stroke="#0A0F0D" strokeWidth="1.5" />
                    <path d="M38 14 C35 8, 28 7, 28 12 C32 14, 35 14, 38 14 Z" fill="#16A34A" stroke="#0A0F0D" strokeWidth="1.5" />
                  </g>
                )}
                {activeDistroId === 'arch' && (
                  <path d="M28 15 L32 7 L38 12 L44 7 L48 15 Z" fill="#16A34A" stroke="#0A0F0D" strokeWidth="1.6" strokeLinejoin="round" />
                )}
                {activeDistroId === 'opensuse' && (
                  <g>
                    <rect x="24" y="15" width="28" height="4" rx="2" fill="#16A34A" stroke="#0A0F0D" strokeWidth="1.4" />
                    <circle cx="32" cy="17" r="3.4" fill="#052E16" stroke="#4ADE80" strokeWidth="1.4" />
                    <circle cx="44" cy="17" r="3.4" fill="#052E16" stroke="#4ADE80" strokeWidth="1.4" />
                  </g>
                )}
                {activeDistroId === 'ubuntu' && (
                  <ellipse cx="38" cy="10" rx="10" ry="2.6" fill="none" stroke="#22C55E" strokeWidth="2.2" />
                )}

                {/* Left Flipper */}
                {mood === 'grab' ? (
                  <g className="animate-flipper-reach-a">
                    <ellipse cx="24" cy="22" rx="5.5" ry="15" transform="rotate(-12 24 22)" fill="#0A0F0D" stroke="#16A34A" strokeWidth="2" />
                  </g>
                ) : mood === 'climb' ? (
                  <g className="animate-flipper-reach-a">
                    <ellipse cx="20" cy="34" rx="5.5" ry="13" transform="rotate(35 20 34)" fill="#0A0F0D" stroke="#16A34A" strokeWidth="2" />
                  </g>
                ) : (
                  <ellipse
                    cx="17"
                    cy="46"
                    rx="6"
                    ry="12.5"
                    transform="rotate(20 17 46)"
                    fill="#0A0F0D"
                    stroke="#16A34A"
                    strokeWidth="2"
                    className={scene === 'laptop' && mood === 'idle' ? 'animate-penguin-type' : ''}
                  />
                )}

                {/* Body */}
                <ellipse cx="38" cy="44" rx="19.5" ry="22.5" fill="#0A0F0D" stroke="#16A34A" strokeWidth="2.4" />
                <circle cx="38" cy="28" r="14.5" fill="#0A0F0D" stroke="#16A34A" strokeWidth="2" />
                <ellipse cx="38" cy="49" rx="12.5" ry="13.5" fill="#16A34A" />
                <ellipse cx="38" cy="50" rx="8.8" ry="9.8" fill="#DCFCE7" opacity="0.92" />

                {/* Stealth Bandana */}
                {showStealthMask && (
                  <g>
                    <rect x="23" y="32" width="30" height="8.5" rx="3" fill="#052E16" stroke="#22C55E" strokeWidth="1.4" />
                    <path d="M53 35 L61 32 L59 38 Z" fill="#16A34A" stroke="#0A0F0D" strokeWidth="1.2" />
                  </g>
                )}

                {/* Eyes / Sunglasses */}
                {showFaceSunglasses ? (
                  <g>
                    <line x1="23" y1="25" x2="53" y2="25" stroke="#22C55E" strokeWidth="2" />
                    <rect x="24" y="23" width="12" height="8" rx="2.5" fill="#050807" stroke="#22C55E" strokeWidth="1.6" />
                    <rect x="40" y="23" width="12" height="8" rx="2.5" fill="#050807" stroke="#22C55E" strokeWidth="1.6" />
                    <line x1="27" y1="25" x2="30" y2="29" stroke="#4ADE80" strokeWidth="1.4" strokeLinecap="round" />
                    <line x1="43" y1="25" x2="46" y2="29" stroke="#4ADE80" strokeWidth="1.4" strokeLinecap="round" />
                  </g>
                ) : (
                  <g>
                    <circle cx="32" cy="27" r="4.6" fill="#052E16" />
                    <circle cx="44" cy="27" r="4.6" fill="#052E16" />
                    {mood === 'clicked' || isJailer ? (
                      <>
                        <circle cx="32" cy="27" r="2.8" fill="#4ADE80" />
                        <circle cx="44" cy="27" r="2.8" fill="#4ADE80" />
                        <path d="M27 22 L36 24" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" />
                        <path d="M49 22 L40 24" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" />
                      </>
                    ) : (
                      <g className="animate-buddy-blink">
                        <circle cx="32" cy="27" r="2.6" fill="#4ADE80" />
                        <circle cx="44" cy="27" r="2.6" fill="#4ADE80" />
                        <circle cx="33" cy="26" r="1" fill="#FFFFFF" />
                        <circle cx="45" cy="26" r="1" fill="#FFFFFF" />
                      </g>
                    )}
                  </g>
                )}

                {/* Beak */}
                <path
                  d="M33 32 Q38 30 43 32 L38 37 Z"
                  fill="#22C55E"
                  stroke="#0A0F0D"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />

                {/* Right Flipper + Props (including Stage 4 Blaster Gun!) */}
                {dragonActive ? (
                  /* PENGUIN BLASTER GUN IN STAGE 4 DRAGON BATTLE */
                  <g>
                    <ellipse cx="57" cy="44" rx="5.5" ry="11.5" transform="rotate(-65 57 44)" fill="#16A34A" stroke="#0A0F0D" strokeWidth="2" />
                    <rect x="59" y="34" width="22" height="8" rx="2.5" fill="#0A0F0D" stroke="#22C55E" strokeWidth="1.8" />
                    <rect x="61" y="42" width="6" height="8" rx="1.5" fill="#16A34A" stroke="#0A0F0D" strokeWidth="1.4" />
                    <circle cx="83" cy="38" r="2.5" fill="#4ADE80" />
                  </g>
                ) : mood === 'grab' ? (
                  <g className="animate-flipper-reach-b">
                    <ellipse cx="52" cy="22" rx="5.5" ry="15" transform="rotate(12 52 22)" fill="#16A34A" stroke="#0A0F0D" strokeWidth="2" />
                  </g>
                ) : mood === 'climb' ? (
                  <g className="animate-flipper-reach-b">
                    <ellipse cx="61" cy="34" rx="5.5" ry="13" transform="rotate(-40 61 34)" fill="#16A34A" stroke="#0A0F0D" strokeWidth="2" />
                  </g>
                ) : isJailer ? (
                  <g className="animate-jailer-swag">
                    <ellipse cx="59" cy="40" rx="5.5" ry="12" transform="rotate(-55 59 40)" fill="#16A34A" stroke="#0A0F0D" strokeWidth="2" />
                    <g transform="translate(56, 22) rotate(-14)">
                      <rect x="0" y="2" width="10" height="6.5" rx="2" fill="#050807" stroke="#22C55E" strokeWidth="1.5" />
                      <rect x="12" y="2" width="10" height="6.5" rx="2" fill="#050807" stroke="#22C55E" strokeWidth="1.5" />
                      <line x1="10" y1="4.5" x2="12" y2="4.5" stroke="#22C55E" strokeWidth="1.6" />
                      <line x1="2" y1="3.5" x2="5" y2="7" stroke="#4ADE80" strokeWidth="1.2" strokeLinecap="round" />
                      <line x1="14" y1="3.5" x2="17" y2="7" stroke="#4ADE80" strokeWidth="1.2" strokeLinecap="round" />
                    </g>
                  </g>
                ) : scene === 'juice' && mood === 'idle' ? (
                  <g className="animate-penguin-sip">
                    <ellipse cx="57" cy="44" rx="5.5" ry="11" transform="rotate(-35 57 44)" fill="#16A34A" stroke="#0A0F0D" strokeWidth="2" />
                    <path d="M58 36 L72 36 L69 54 L61 54 Z" fill="#22C55E" stroke="#0A0F0D" strokeWidth="1.8" />
                    <rect x="57" y="34" width="16" height="3" rx="1.5" fill="#0A0F0D" />
                    <path d="M65 34 L63 24 L53 28" stroke="#4ADE80" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                  </g>
                ) : scene === 'mobile' && mood === 'idle' ? (
                  <g>
                    <ellipse
                      cx="57"
                      cy="45"
                      rx="5.5"
                      ry="11"
                      transform="rotate(-35 57 45)"
                      fill="#16A34A"
                      stroke="#0A0F0D"
                      strokeWidth="2"
                      className="animate-penguin-type"
                    />
                    <rect x="60" y="31" width="14" height="22" rx="3" fill="#0A0F0D" stroke="#22C55E" strokeWidth="1.8" />
                    <rect x="62.5" y="34" width="9" height="14" rx="1.5" fill="#052E16" />
                    <line x1="64" y1="37" x2="70" y2="37" stroke="#4ADE80" strokeWidth="1.4" strokeLinecap="round" />
                    <line x1="64" y1="41" x2="69" y2="41" stroke="#22C55E" strokeWidth="1.4" strokeLinecap="round" />
                    <line x1="64" y1="45" x2="70" y2="45" stroke="#4ADE80" strokeWidth="1.4" strokeLinecap="round" />
                  </g>
                ) : (
                  <g className={mood === 'clicked' ? 'animate-buddy-wave' : ''}>
                    <ellipse cx="59" cy="46" rx="6" ry="12.5" transform="rotate(-20 59 46)" fill="#16A34A" stroke="#0A0F0D" strokeWidth="2" />
                  </g>
                )}

                {/* Mini Linux Laptop */}
                {scene === 'laptop' && mood === 'idle' && !dragonActive && (
                  <g>
                    <rect x="20" y="47" width="36" height="20" rx="2.5" fill="#0A0F0D" stroke="#22C55E" strokeWidth="1.8" />
                    <rect x="23" y="50" width="30" height="14" rx="1.5" fill="#052E16" />
                    <text x="26" y="59" fill="#4ADE80" fontSize="7" fontFamily="monospace" fontWeight="bold">
                      $&gt;_
                    </text>
                    <path d="M16 68 L60 68 L56 71 L20 71 Z" fill="#16A34A" stroke="#0A0F0D" strokeWidth="1.4" />
                  </g>
                )}

                {/* Webbed Feet */}
                <ellipse
                  cx="29"
                  cy="70"
                  rx="7"
                  ry="3.6"
                  fill="#16A34A"
                  stroke="#0A0F0D"
                  strokeWidth="1.8"
                  className={mood === 'walk' || mood === 'climb' ? 'animate-buddy-leg-a' : ''}
                />
                <ellipse
                  cx="47"
                  cy="70"
                  rx="7"
                  ry="3.6"
                  fill="#22C55E"
                  stroke="#0A0F0D"
                  strokeWidth="1.8"
                  className={mood === 'walk' || mood === 'climb' ? 'animate-buddy-leg-b' : ''}
                />
              </svg>
            </button>

            {/* Subtle Hover Hide Control (Dragon never returns after defeat until reload/new tab) */}
            <div className="opacity-0 group-hover:opacity-100 -ml-2 -mt-12 flex flex-col gap-1 transition">
              <button
                type="button"
                onClick={() => setMinimized(true)}
                className="rounded-full border border-neutral-300 bg-white p-1 text-neutral-600 shadow hover:border-emerald-600 hover:text-neutral-950 cursor-pointer"
                title="Hide penguin"
                aria-label="Hide penguin"
              >
                <X className="h-3 w-3" />
              </button>
              {!dragonActive && !dragonDefeated && (
                <button
                  type="button"
                  onClick={startDragonBattle}
                  className="rounded-full border border-red-400 bg-neutral-950 px-1.5 py-0.5 text-[9px] font-bold text-red-400 shadow hover:bg-red-600 hover:text-white cursor-pointer"
                  title="Summon Dragon Boss"
                  aria-label="Summon Dragon Boss"
                >
                  Boss
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
