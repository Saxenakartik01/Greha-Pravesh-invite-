import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import introDoorVideo from "../assets/videos/intro-door.mp4";
import heroGaneshaAvif from "../assets/images/hero-ganesha.avif";
import heroGaneshaWebp from "../assets/images/hero-ganesha.webp";
import heroGaneshaImg from "../assets/images/hero-ganesha.jpg";
import shagunFrameAvif from "../assets/images/shagun-frame.avif";
import shagunFrameWebp from "../assets/images/shagun-frame.webp";
import shagunFrameImg from "../assets/images/shagun-frame.png";
import hangingBellAvif from "../assets/images/hanging-bell.avif";
import hangingBellWebp from "../assets/images/hanging-bell.webp";
import hangingBellImg from "../assets/images/hanging-bell.png";
import lotusPetalAvif from "../assets/images/lotus-petal.avif";
import lotusPetalWebp from "../assets/images/lotus-petal.webp";
import lotusPetalImg from "../assets/images/lotus-petal.png";
import kalashAvif from "../assets/images/kalash.avif";
import kalashWebp from "../assets/images/kalash.webp";
import kalashImg from "../assets/images/kalash.jpg";
import kalashVideo from "../assets/videos/kalash-stapna.mp4";
import yantraAvif from "../assets/images/yantra.avif";
import yantraWebp from "../assets/images/yantra.webp";
import yantraImg from "../assets/images/yantra.jpg";
import vastuVideo from "../assets/videos/vastu.mp4";
import havanAvif from "../assets/images/havan.avif";
import havanWebp from "../assets/images/havan.webp";
import havanImg from "../assets/images/havan.jpg";
import havanVideo from "../assets/videos/pavitra-agni.mp4";
import dinnerAvif from "../assets/images/dinner.avif";
import dinnerWebp from "../assets/images/dinner.webp";
import dinnerImg from "../assets/images/dinner.jpg";
import dinnerVideo from "../assets/videos/bhooj.mp4";
import floralStripAvif from "../assets/images/floral-strip.avif";
import floralStripWebp from "../assets/images/floral-strip.webp";
import floralStrip from "../assets/images/floral-strip.jpg";
import {
  Flourish,
  IconArrow,
  IconCalendar,
  IconClock,
  IconPin,
  Lotus,
} from "./Ornaments";

const FADE_TOP =
  "linear-gradient(to bottom, rgba(52,28,7,.32), rgba(52,28,7,0) 26%, rgba(52,28,7,0) 72%, rgba(126,88,38,.34))";

const MASK_STRIP =
  "linear-gradient(to top, #000 65%, rgba(0,0,0,0) 100%)";

type PictureSources = {
  avif: string;
  webp: string;
  fallback: string;
  width: number;
  height: number;
};

function PictureImg({
  sources,
  alt = "",
  className = "",
  style,
  lazy = false,
  ariaHidden,
}: {
  sources: PictureSources;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  lazy?: boolean;
  ariaHidden?: boolean;
}) {
  return (
    <picture className="contents">
      <source srcSet={sources.avif} type="image/avif" />
      <source srcSet={sources.webp} type="image/webp" />
      <img
        src={sources.fallback}
        alt={alt}
        width={sources.width}
        height={sources.height}
        loading={lazy ? "lazy" : "eager"}
        decoding="async"
        aria-hidden={ariaHidden}
        style={style}
        className={className}
      />
    </picture>
  );
}

const IMG_HERO: PictureSources = {
  avif: heroGaneshaAvif,
  webp: heroGaneshaWebp,
  fallback: heroGaneshaImg,
  width: 942,
  height: 1670,
};
const IMG_SHAGUN_FRAME: PictureSources = {
  avif: shagunFrameAvif,
  webp: shagunFrameWebp,
  fallback: shagunFrameImg,
  width: 1130,
  height: 1017,
};
const IMG_BELL: PictureSources = {
  avif: hangingBellAvif,
  webp: hangingBellWebp,
  fallback: hangingBellImg,
  width: 1010,
  height: 1536,
};
const IMG_PETAL: PictureSources = {
  avif: lotusPetalAvif,
  webp: lotusPetalWebp,
  fallback: lotusPetalImg,
  width: 611,
  height: 326,
};
const IMG_FLORAL: PictureSources = {
  avif: floralStripAvif,
  webp: floralStripWebp,
  fallback: floralStrip,
  width: 1600,
  height: 900,
};
const IMG_KALASH: PictureSources = {
  avif: kalashAvif,
  webp: kalashWebp,
  fallback: kalashImg,
  width: 1125,
  height: 980,
};
const IMG_YANTRA: PictureSources = {
  avif: yantraAvif,
  webp: yantraWebp,
  fallback: yantraImg,
  width: 1125,
  height: 1060,
};
const IMG_HAVAN: PictureSources = {
  avif: havanAvif,
  webp: havanWebp,
  fallback: havanImg,
  width: 1672,
  height: 941,
};
const IMG_DINNER: PictureSources = {
  avif: dinnerAvif,
  webp: dinnerWebp,
  fallback: dinnerImg,
  width: 1672,
  height: 941,
};

function FloralStrip() {
  return (
    <PictureImg
      sources={IMG_FLORAL}
      lazy
      ariaHidden
      className="pointer-events-none absolute bottom-0 left-0 w-full object-cover object-bottom mix-blend-darken"
      style={{ height: "15cqw", maskImage: MASK_STRIP, WebkitMaskImage: MASK_STRIP }}
    />
  );
}

function Scrim({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`absolute inset-0 ${className}`} />;
}

function playTempleBell() {
  try {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    if (ctx.state === "suspended") void ctx.resume();
    const now = ctx.currentTime;
    [
      { freq: 528, amp: 0.22, decay: 2.2 },
      { freq: 1056, amp: 0.14, decay: 1.7 },
      { freq: 1584, amp: 0.08, decay: 1.3 },
      { freq: 2240, amp: 0.05, decay: 0.9 },
    ].forEach(({ freq, amp, decay }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(amp, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.1);
    });
    window.setTimeout(() => void ctx.close(), 2600);
  } catch {
    /* audio unavailable — silent fallback */
  }
}

function HangingBells({
  zClass = "z-30",
  edge = "4%",
  sizeClass = "w-[27cqw]",
}: {
  zClass?: string;
  edge?: string;
  sizeClass?: string;
}) {
  const ring = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    playTempleBell();
  };

  return (
    <>
      <button
        type="button"
        onClick={ring}
        aria-label="घंटी बजाएं"
        style={{ left: edge, "--delay": "0s" } as CSSProperties}
        className={`bell-sway pointer-events-auto absolute top-0 ${zClass} ${sizeClass} cursor-pointer bg-transparent p-0 drop-shadow-[0_0.8cqw_1.2cqw_rgba(48,20,5,.45)] focus-visible:outline focus-visible:outline-[0.4cqw] focus-visible:outline-[#fff6dd]`}
      >
        <PictureImg sources={IMG_BELL} className="pointer-events-none block h-auto w-full" />
      </button>
      <button
        type="button"
        onClick={ring}
        aria-label="घंटी बजाएं"
        style={{ right: edge, "--delay": "-2.25s" } as CSSProperties}
        className={`bell-sway pointer-events-auto absolute top-0 ${zClass} ${sizeClass} cursor-pointer bg-transparent p-0 drop-shadow-[0_0.8cqw_1.2cqw_rgba(48,20,5,.45)] focus-visible:outline focus-visible:outline-[0.4cqw] focus-visible:outline-[#fff6dd]`}
      >
        <PictureImg sources={IMG_BELL} className="pointer-events-none block h-auto w-full" />
      </button>
    </>
  );
}

/* ============ 1 · cover ============ */
export function Cover({
  onOpen,
  onFinish,
  opening = false,
}: {
  onOpen?: () => void;
  onFinish?: () => void;
  opening?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const open = () => {
    if (opening) return;
    onOpen?.();
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          onFinish?.();
        });
      }
    } else {
      onFinish?.();
    }
  };

  const skip = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    onFinish?.();
  };

  return (
    <div className="relative w-full flex-1 overflow-hidden select-none bg-[#241105]">
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onEnded={() => onFinish?.()}
        style={{ transform: "translateZ(0)", willChange: "transform" }}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={introDoorVideo} type="video/mp4" />
      </video>

      {/* Left & right hanging temple bells */}
      <HangingBells zClass="z-30" />

      {/* Top-right Skip button */}
      <button
        type="button"
        onClick={skip}
        className="absolute right-[4cqw] top-[4cqw] z-40 cursor-pointer rounded-full border-[0.35cqw] border-[#d7af66]/75 bg-[#241105]/55 px-[4.2cqw] py-[1.4cqw] font-ui text-[3.3cqw] font-medium tracking-[.05em] text-[#fdf3df] backdrop-blur-xs transition-colors hover:bg-[#241105]/80 active:scale-[.97] focus-visible:outline focus-visible:outline-[0.4cqw] focus-visible:outline-[#fff6dd]"
      >
        Skip
      </button>

      {/* Invitation text overlay — disappears when video plays */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-[25cqw] z-30 flex flex-col items-center px-[12cqw] text-center transition-opacity duration-500 ease-out ${
          opening ? "opacity-0" : "opacity-100"
        }`}
      >
        <Flourish className="w-[20cqw] text-[#c4912c]" />

        <h1 className="mt-[1.2cqw] font-en text-[10.2cqw] font-bold leading-[1.02] text-[#7c1420]">
          Griha Pravesh
        </h1>
        <p className="mt-[0.6cqw] font-ui text-[3.1cqw] font-semibold tracking-[.16em] text-[#5c3917]">
          CEREMONY
        </p>
        <p className="mt-[0.3cqw] font-ui text-[2.9cqw] font-semibold tracking-[.1em] text-[#5c3917]">
          OF OUR NEW HOME ON
        </p>

        <div className="mt-[1.4cqw] flex w-[48cqw] items-center gap-[2cqw] text-[#7c1420]">
          <span className="h-[0.25cqw] flex-1 bg-[#a86a3a]/65" />
          <Lotus className="w-[5.5cqw] shrink-0" />
          <span className="h-[0.25cqw] flex-1 bg-[#a86a3a]/65" />
        </div>

        <div className="mt-[1.4cqw] flex items-center justify-center gap-[3.5cqw] text-[#5c3917]">
          <span className="border-y-[0.25cqw] border-[#a86a3a]/65 px-[2cqw] py-[0.5cqw] font-ui text-[2.8cqw] font-semibold tracking-[.08em]">
            SUNDAY
          </span>
          <div className="flex flex-col items-center leading-none">
            <span className="font-ui text-[2.6cqw] font-semibold tracking-[.1em]">JULY</span>
            <span className="font-en text-[7.6cqw] font-bold text-[#7c1420]">28</span>
          </div>
          <span className="border-y-[0.25cqw] border-[#a86a3a]/65 px-[2cqw] py-[0.5cqw] font-ui text-[2.8cqw] font-semibold tracking-[.08em]">
            AT 8AM
          </span>
        </div>
      </div>

      {/* Bottom Tap to Open button */}
      <div
        className={`absolute inset-x-0 bottom-[8cqw] z-30 flex justify-center transition-opacity duration-500 ease-out ${
          opening ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <button
          type="button"
          onClick={open}
          className="cursor-pointer rounded-full border-[0.5cqw] border-[#d7af66] bg-[linear-gradient(180deg,#fffaf0_0%,#f5e3b8_55%,#e8c882_100%)] px-[8cqw] py-[2.8cqw] font-ui text-[4cqw] font-semibold tracking-[.06em] text-[#6d3b17] shadow-[0_1cqw_2.4cqw_rgba(48,25,5,.45)] transition-transform duration-200 hover:-translate-y-[0.5cqw] active:scale-[.97] focus-visible:outline focus-visible:outline-[0.5cqw] focus-visible:outline-[#fff6dd]"
        >
          Tap to Open
        </button>
      </div>
    </div>
  );
}

/* ============ 2 · hero shrine with realistic diya flames ============ */
const HERO_IMG_RATIO = 942 / 1670;

const DIYAS = [
  { x: "50.31%", y: "74.74%", size: 2.6, dur: "2.1s", delay: "0s" },
  { x: "10.34%", y: "46.86%", size: 1.55, dur: "2.4s", delay: "0.35s" },
  { x: "89.58%", y: "46.88%", size: 1.55, dur: "2.25s", delay: "0.7s" },
  { x: "23.20%", y: "52.40%", size: 1.25, dur: "1.95s", delay: "0.2s" },
  { x: "77.35%", y: "52.40%", size: 1.25, dur: "2.3s", delay: "0.55s" },
  { x: "31.89%", y: "35.57%", size: 1.05, dur: "2.05s", delay: "0.45s" },
  { x: "68.79%", y: "35.66%", size: 1.05, dur: "2.15s", delay: "0.85s" },
] as const;

function DiyaFlame({
  x,
  y,
  size,
  dur,
  delay,
}: {
  x: string;
  y: string;
  size: number;
  dur: string;
  delay: string;
}) {
  const vars = { "--dur": dur, "--delay": delay } as CSSProperties;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{
        left: x,
        top: y,
        ...vars,
      }}
    >
      {/* Warm ambient aura */}
      <span
        className="diya-glow absolute left-0 top-0 rounded-full mix-blend-screen"
        style={{
          width: `${size * 4.8}cqw`,
          height: `${size * 4.8}cqw`,
          background:
            "radial-gradient(circle, rgba(255,196,82,0.44) 0%, rgba(255,126,20,0.18) 45%, rgba(255,90,0,0) 72%)",
        }}
      />

      {/* Slender tapered outer flame */}
      <span
        className="diya-flame absolute left-0 top-0 block mix-blend-screen"
        style={{
          width: `${size}cqw`,
          height: `${size * 3.1}cqw`,
          borderRadius: "50% 50% 50% 50% / 76% 76% 24% 24%",
          background:
            "radial-gradient(ellipse at 50% 74%, #fff8d6 0%, #ffd166 34%, #ff8811 70%, rgba(255,84,0,0) 100%)",
          boxShadow: `0 0 ${size * 1.1}cqw rgba(255,170,40,0.65)`,
        }}
      >
        {/* Subtle blue wick base */}
        <span
          className="absolute bottom-[4%] left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: `${size * 0.4}cqw`,
            height: `${size * 0.36}cqw`,
            background: "rgba(110, 165, 255, 0.45)",
            filter: "blur(0.12cqw)",
          }}
        />
        {/* Slender bright white-gold inner core */}
        <span
          className="diya-core absolute bottom-[9%] left-1/2 block"
          style={{
            width: `${size * 0.44}cqw`,
            height: `${size * 1.85}cqw`,
            borderRadius: "50% 50% 50% 50% / 76% 76% 24% 24%",
            background:
              "radial-gradient(ellipse at 50% 70%, #ffffff 0%, #fff6c4 52%, rgba(255,214,102,0) 100%)",
          }}
        />
      </span>
    </div>
  );
}

const PETAL_PRESETS = Array.from({ length: 18 }, (_, i) => ({
  left: `${4 + ((i * 5.3 + (i % 3) * 2) % 90)}%`,
  width: `${4.8 + (i % 4) * 0.9}cqw`,
  dur: `${5.6 + (i % 5) * 0.6}s`,
  delay: `${(i % 6) * 0.12}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 10)}px`,
  r0: `${(i * 37) % 360}deg`,
  r1: `${((i * 37) % 360) + (i % 2 === 0 ? 180 : -180)}deg`,
}));

export function HeroShrine() {
  const boxRef = useRef<HTMLDivElement>(null);
  const nextShowerId = useRef(1);
  const [coverSize, setCoverSize] = useState<{ w: number; h: number } | null>(null);
  const [showers, setShowers] = useState<number[]>([]);

  const triggerShower = () => {
    const id = nextShowerId.current++;
    setShowers((prev) => [...prev, id]);
    window.setTimeout(() => {
      setShowers((prev) => prev.filter((item) => item !== id));
    }, 10000);
  };

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const boxRatio = w / h;
      setCoverSize(
        boxRatio > HERO_IMG_RATIO
          ? { w, h: w / HERO_IMG_RATIO }
          : { w: h * HERO_IMG_RATIO, h }
      );
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={boxRef}
      onClick={triggerShower}
      className="relative flex-1 cursor-pointer overflow-hidden select-none"
    >
      <PictureImg
        sources={IMG_HERO}
        alt="श्री गणेश"
        className="absolute inset-0 h-full w-full object-cover object-[50%_75%]"
      />
      {/* Left & right hanging temple bells */}
      <HangingBells zClass="z-10" edge="-2%" sizeClass="w-[32cqw]" />
      {coverSize && (
        <div
          className="pointer-events-none absolute left-1/2 top-[75%] -translate-x-1/2 -translate-y-[75%]"
          style={{ width: coverSize.w, height: coverSize.h }}
        >
          {DIYAS.map((d) => (
            <DiyaFlame key={`${d.x}-${d.y}`} {...d} />
          ))}
        </div>
      )}

      {showers.map((id) => (
        <div key={id} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {PETAL_PRESETS.map((p, i) => (
            <PictureImg
              key={i}
              sources={IMG_PETAL}
              className="petal-fall absolute -top-[10cqw]"
              style={
                {
                  left: p.left,
                  width: p.width,
                  "--dur": p.dur,
                  "--delay": p.delay,
                  "--drift": p.drift,
                  "--r0": p.r0,
                  "--r1": p.r1,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/* ============ 3 · shubh shagun scratch card ============ */
export function ShubhShagun({ onScratched }: { onScratched?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratchingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const fillUnscratched = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(200, Math.round(rect.width * dpr));
    const h = Math.max(140, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#5c0b14";
    ctx.fillRect(0, 0, w, h);
    strokeCountRef.current = 0;
  };

  useEffect(() => {
    fillUnscratched();
    const onResize = () => {
      if (!revealed) fillUnscratched();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const getLocalPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const eraseBrush = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    const radius = Math.max(16, canvas.width * 0.055);
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    const steps = Math.max(1, Math.ceil(dist / (radius * 0.25)));

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const cx = from.x + dx * t;
      const cy = from.y + dy * t;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx) return;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 128) {
      total++;
      if (data[i] < 128) cleared++;
    }
    if (total > 0 && cleared / total >= 0.55) {
      setRevealed(true);
      onScratched?.();
    }
  };

  return (
    <div className="relative flex flex-1 flex-col items-center justify-center gap-[2.8cqw] overflow-hidden px-[6cqw] pb-[14cqw] pt-[2cqw] text-center select-none">
      {/* Top heading */}
      <div className="flex w-full flex-col items-center">
        <Flourish className="w-[24cqw] text-[#c49234]" />
        <h2 className="mt-[1.4cqw] font-display text-[10cqw] font-extrabold leading-[1.12] text-[#6d0f1a]">
          शुभ शगुन
        </h2>
        <p className="mt-[0.8cqw] font-en text-[4.3cqw] font-semibold tracking-[.02em] text-[#2c170b]">
          Scratch to Reveal Your Special Day
        </p>

        <div className="mt-[1.8cqw] flex w-[64cqw] items-center gap-[2.5cqw] text-[#7c1420]">
          <span className="h-[0.28cqw] flex-1 bg-[#a86a3a]/60" />
          <Lotus className="w-[8cqw] shrink-0" />
          <span className="h-[0.28cqw] flex-1 bg-[#a86a3a]/60" />
        </div>
      </div>

      {/* Scratch card */}
      <div className="relative w-[84cqw]">
        <PictureImg
          sources={IMG_SHAGUN_FRAME}
          lazy
          alt="Sunday 28 July 2025 at 8:00 AM"
          className="pointer-events-none block h-auto w-full"
        />

        {/* Solid maroon fill inside the inner parchment panel (unscratched) */}
        <div
          className="absolute overflow-hidden rounded-[1.6cqw]"
          style={{
            left: "13.63%",
            top: "16.42%",
            width: "72.74%",
            height: "67.35%",
          }}
        >
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              if (revealed) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchingRef.current = true;
              const pt = getLocalPt(e);
              lastPtRef.current = pt;
              eraseBrush(pt, pt);
            }}
            onPointerMove={(e) => {
              if (!scratchingRef.current || revealed) return;
              const pt = getLocalPt(e);
              eraseBrush(lastPtRef.current ?? pt, pt);
              lastPtRef.current = pt;
              strokeCountRef.current += 1;
              if (strokeCountRef.current % 10 === 0) checkProgress();
            }}
            onPointerUp={() => {
              if (!scratchingRef.current) return;
              scratchingRef.current = false;
              lastPtRef.current = null;
              checkProgress();
            }}
            onPointerCancel={() => {
              scratchingRef.current = false;
              lastPtRef.current = null;
            }}
            className={`h-full w-full touch-none cursor-grab transition-opacity duration-500 active:cursor-grabbing ${
              revealed ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          />
        </div>
      </div>

      {/* Bottom instruction + Reset */}
      <div className="flex w-full flex-col items-center">
        <div className="flex items-center justify-center gap-[2.8cqw] text-[#4e1810]">
          <svg
            viewBox="0 0 32 32"
            className="w-[8cqw] shrink-0 text-[#6d181c]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 14V7.5a2.2 2.2 0 0 1 4.4 0V13m0-1.5a2.1 2.1 0 0 1 4.2 0v2m0-1a2.1 2.1 0 0 1 4.2 0v5.5c0 4.8-3.2 8.2-7.8 8.2h-1.6c-3 0-5.4-1.6-6.9-4.2l-2.8-4.8a2 2 0 0 1 3.4-2.1l2.9 3.6Z" />
            <path d="M9.5 6.5a5 5 0 0 1 9.4-1" strokeDasharray="2 2" />
          </svg>
          <p className="text-left font-hi text-[3.9cqw] font-semibold leading-[1.35] text-[#2c170b]">
            अपना शुभ निमंत्रण जानने के लिए
            <br />
            यहाँ स्क्रैच करें
          </p>
        </div>

        <div className="mt-[2.2cqw] flex w-[56cqw] items-center gap-[2.5cqw] text-[#7c1420]">
          <span className="h-[0.28cqw] flex-1 bg-[#a86a3a]/60" />
          <Lotus className="w-[7.5cqw] shrink-0" />
          <span className="h-[0.28cqw] flex-1 bg-[#a86a3a]/60" />
        </div>
      </div>
    </div>
  );
}

/* ============ 4-7 · rituals ============ */
function Ritual({
  img,
  video,
  title,
  time,
  body,
  titleClass = "text-[8.2cqw]",
  ornament,
}: {
  img: PictureSources;
  video?: string;
  title: string;
  time?: string;
  body: string;
  titleClass?: string;
  ornament: "top" | "under";
}) {
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [videoOpen]);

  return (
    <div className="relative flex flex-1 flex-col">
      <div
        onClick={video ? () => setVideoOpen(true) : undefined}
        role={video ? "button" : undefined}
        tabIndex={video ? 0 : undefined}
        onKeyDown={
          video
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setVideoOpen(true);
                }
              }
            : undefined
        }
        aria-label={video ? `${title} वीडियो देखें` : undefined}
        className={`relative shrink-0 overflow-hidden ${video ? "cursor-pointer" : ""}`}
        style={{ height: "106cqw" }}
      >
        <PictureImg sources={img} lazy className="h-full w-full object-cover" />
        <Scrim className={FADE_TOP} />
      </div>

      {video &&
        videoOpen &&
        createPortal(
          <div
            onClick={() => setVideoOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c0c04]/75 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[420px] overflow-hidden rounded-[20px] border-[3px] border-[#d7af66] bg-[#241105] shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            >
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="absolute right-3 top-3 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#d7af66]/70 bg-[#241105]/75 text-sm font-bold text-[#fdf3df] transition-colors hover:bg-[#241105]"
              >
                ✕
              </button>
              <video
                autoPlay
                loop
                playsInline
                controls
                className="block max-h-[82dvh] w-full object-contain"
              >
                <source src={video} type="video/mp4" />
              </video>
            </div>
          </div>,
          document.body
        )}

      <div className="relative flex min-h-0 flex-1 flex-col items-center px-[7cqw] pb-[22cqw] pt-[4cqw] text-center">
        {ornament === "top" && <Lotus className="w-[6.5cqw] shrink-0 text-[#c0245f]" />}
        <h2
          className={`mt-[2.5cqw] font-display font-extrabold leading-[1.24] text-[#93291d] ${titleClass}`}
        >
          {title}
        </h2>
        {ornament === "under" && (
          <Flourish className="mt-[3cqw] w-[40cqw] shrink-0 text-[#b0472c]" />
        )}
        {time && (
          <div className="mt-[2.6cqw] inline-flex items-center gap-[1.8cqw] rounded-full border-[0.35cqw] border-[#d7af66] bg-[#fdf7e9] px-[4.2cqw] py-[1cqw] font-ui text-[3.4cqw] font-semibold text-[#7a4b1e] shadow-[0_0.4cqw_1cqw_rgba(120,84,36,.12)]">
            <IconClock className="w-[3.8cqw] shrink-0 text-[#9c2a1e]" />
            <span>{time}</span>
          </div>
        )}
        <p className="mt-[3.8cqw] font-hi text-[4.4cqw] font-semibold leading-[1.52] text-[#6d4a26]">
          {body}
        </p>
        <Lotus className="mt-auto w-[13cqw] shrink-0 text-[#c0245f]" />
      </div>

      <FloralStrip />
    </div>
  );
}

/* ============ 7 · feast + details ============ */
function DetailRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex items-center gap-[3cqw]">
      <span className="w-[5cqw] shrink-0 text-[#9c2a1e]">{icon}</span>
      <span className="font-hi text-[4cqw] font-semibold leading-[1.4] text-[#5f3d1c]">
        <span className="font-bold">{label}</span> : {children}
      </span>
    </li>
  );
}

function Feast() {
  const [rsvp, setRsvp] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestsCount, setGuestsCount] = useState("2");
  const [blessing, setBlessing] = useState("");

  useEffect(() => {
    if (!rsvpOpen && !videoOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, [rsvpOpen, videoOpen]);

  const submitRsvp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRsvp(true);
    setRsvpOpen(false);
  };

  const maps =
    "https://www.google.com/maps/search/?api=1&query=123+Green+Park+New+Delhi+110016";

  return (
    <div className="relative flex flex-1 flex-col">
      <div
        onClick={() => setVideoOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setVideoOpen(true);
          }
        }}
        aria-label="सह भोज एवं शुभ निमंत्रण वीडियो देखें"
        className="relative shrink-0 cursor-pointer overflow-hidden"
        style={{ height: "80cqw" }}
      >
        <PictureImg sources={IMG_DINNER} lazy className="h-full w-full object-cover" />
        <Scrim className={FADE_TOP} />
      </div>

      {videoOpen &&
        createPortal(
          <div
            onClick={() => setVideoOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c0c04]/75 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[420px] overflow-hidden rounded-[20px] border-[3px] border-[#d7af66] bg-[#241105] shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            >
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="absolute right-3 top-3 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#d7af66]/70 bg-[#241105]/75 text-sm font-bold text-[#fdf3df] transition-colors hover:bg-[#241105]"
              >
                ✕
              </button>
              <video
                autoPlay
                loop
                playsInline
                controls
                className="block max-h-[82dvh] w-full object-contain"
              >
                <source src={dinnerVideo} type="video/mp4" />
              </video>
            </div>
          </div>,
          document.body
        )}

      <div className="relative flex min-h-0 flex-1 flex-col items-center px-[6.5cqw] pb-[20cqw] pt-[4cqw] text-center">
        <h2 className="font-display text-[6.6cqw] font-extrabold leading-[1.22] text-[#93291d]">
          सह भोज एवं शुभ निमंत्रण
        </h2>
        <p className="mt-[3cqw] font-hi text-[4.2cqw] font-semibold leading-[1.5] text-[#6d4a26]">
          आप सादर आमंत्रित हैं हमारे नए घर के गृह प्रवेश समारोह में सहभागी बनने के लिए।
        </p>

        <ul className="mt-[3.5cqw] w-full space-y-[2cqw] rounded-[4cqw] border-[0.35cqw] border-[#dcc190] bg-[#fdf7e9] px-[4.5cqw] py-[2.6cqw] text-left shadow-[0_0.6cqw_1.6cqw_rgba(120,84,36,.16)]">
          <DetailRow icon={<IconCalendar className="w-full" />} label="तिथि">
            28 जून 2025
          </DetailRow>
          <DetailRow icon={<IconClock className="w-full" />} label="समय">
            8:00 AM
          </DetailRow>
          <DetailRow icon={<IconPin className="w-full" />} label="स्थान">
            123, Green Park, New Delhi - 110016
          </DetailRow>
        </ul>

        {rsvp ? (
          <p
            role="status"
            className="mt-[3.5cqw] rounded-full bg-[#f2e3c6] px-[6cqw] py-[2.6cqw] font-hi text-[4cqw] font-bold text-[#7c5a2c]"
          >
            धन्यवाद{guestName.trim() ? `, ${guestName.trim()}` : ""}! आपकी उपस्थिति दर्ज हो गई ✓
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setRsvpOpen(true)}
            className="mt-[3.5cqw] flex cursor-pointer items-center gap-[2.5cqw] rounded-full bg-[linear-gradient(180deg,#a7253a,#7d1526)] px-[8cqw] py-[2.4cqw] font-ui text-[4.4cqw] font-semibold text-white shadow-[0_0.9cqw_2cqw_rgba(125,21,38,.4)] transition-all duration-200 hover:brightness-110 active:scale-[.97] focus-visible:outline focus-visible:outline-[0.5cqw] focus-visible:outline-[#7d1526]"
          >
            RSVP Now
            <IconArrow className="w-[4.6cqw]" />
          </button>
        )}

        {rsvpOpen &&
          createPortal(
            <div
              onClick={() => setRsvpOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c0c04]/70 p-4 backdrop-blur-xs"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="parchment relative w-full max-w-[400px] overflow-hidden rounded-[22px] border-[3px] border-[#d7af66] p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
              >
                <button
                  type="button"
                  onClick={() => setRsvpOpen(false)}
                  aria-label="Close RSVP card"
                  className="absolute right-3 top-3 flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#d7af66]/70 bg-[#fdf7e9] text-sm font-bold text-[#6d4a26] transition-colors hover:bg-[#f2e3c6]"
                >
                  ✕
                </button>

                <Lotus className="mx-auto w-9 text-[#c0245f]" />
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[#93291d]">
                  शुभ निमंत्रण RSVP
                </h3>
                <p className="mt-1 font-hi text-sm font-semibold text-[#6d4a26]">
                  कृपया अपनी उपस्थिति की पुष्टि करें
                </p>

                <form onSubmit={submitRsvp} className="mt-4 space-y-3 text-left">
                  <div>
                    <label className="block font-hi text-sm font-bold text-[#5f3d1c]">
                      आपका नाम (Your Name)
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="अपना नाम लिखें"
                      className="mt-1 w-full rounded-xl border border-[#d7af66] bg-[#fffaf0] px-3.5 py-2.5 font-hi text-sm text-[#4a3316] outline-none focus:border-[#93291d]"
                    />
                  </div>

                  <div>
                    <label className="block font-hi text-sm font-bold text-[#5f3d1c]">
                      सदस्यों की संख्या (Guests)
                    </label>
                    <select
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#d7af66] bg-[#fffaf0] px-3.5 py-2.5 font-ui text-sm text-[#4a3316] outline-none focus:border-[#93291d]"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5+">5+ Guests</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-hi text-sm font-bold text-[#5f3d1c]">
                      शुभकामना संदेश (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={blessing}
                      onChange={(e) => setBlessing(e.target.value)}
                      placeholder="मंगल कामना..."
                      className="mt-1 w-full resize-none rounded-xl border border-[#d7af66] bg-[#fffaf0] px-3.5 py-2 font-hi text-sm text-[#4a3316] outline-none focus:border-[#93291d]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[linear-gradient(180deg,#a7253a,#7d1526)] py-2.5 font-ui text-sm font-semibold text-white shadow-[0_6px_16px_rgba(125,21,38,.35)] transition-all hover:brightness-110 active:scale-[.98]"
                  >
                    Confirm RSVP
                    <IconArrow className="w-4" />
                  </button>
                </form>
              </div>
            </div>,
            document.body
          )}

        <a
          href={maps}
          target="_blank"
          rel="noreferrer"
          className="mt-[2.6cqw] flex items-center gap-[2cqw] rounded-full border-[0.35cqw] border-[#d9bf8c] bg-[#fffaf0] px-[5.5cqw] py-[1.7cqw] font-ui text-[3.4cqw] font-semibold text-[#7a5326] transition-colors hover:bg-[#f4e6c8] focus-visible:outline focus-visible:outline-[0.45cqw] focus-visible:outline-[#b9873f]"
        >
          <IconPin className="w-[4.2cqw] text-[#9c2a1e]" />
          View on Maps
        </a>
      </div>

      <FloralStrip />
    </div>
  );
}

export const SCREENS: { id: string; node: ReactNode }[] = [
  { id: "phone-1", node: <Cover /> },
  {
    id: "phone-2",
    node: <HeroShrine />,
  },
  {
    id: "phone-shagun",
    node: <ShubhShagun />,
  },
  {
    id: "phone-3",
    node: (
      <Ritual
        img={IMG_KALASH}
        video={kalashVideo}
        title="कलश स्थापना एवं गृह प्रवेश"
        time="8:00 AM – 9:00 AM"
        titleClass="text-[6.9cqw]"
        body="पवित्र जल, आम्रपल्लव और श्रीफल से सुसज्जित मंगल कलश की स्थापना के साथ नए घर में सुख, समृद्धि, शांति और सकारात्मक ऊर्जा के स्वागत हेतु शुभ गृह प्रवेश।"
        ornament="top"
      />
    ),
  },
  {
    id: "phone-4",
    node: (
      <Ritual
        img={IMG_YANTRA}
        video={vastuVideo}
        title="वास्तु एवं नवग्रह पूजा"
        time="9:00 AM – 10:30 AM"
        titleClass="text-[6.9cqw]"
        body="नए आवास के हर कोने में वास्तु शांति, दैवीय संतुलन तथा सभी नौ ग्रहों की शुभ कृपा, आरोग्य और दीर्घायु की प्राप्ति हेतु विशेष वैदिक पूजन एवं मंत्रोच्चार।"
        ornament="top"
      />
    ),
  },
  {
    id: "phone-5",
    node: (
      <Ritual
        img={IMG_HAVAN}
        video={havanVideo}
        title="पवित्र हवन"
        time="10:30 AM – 11:30 AM"
        body="वैदिक मंत्रों और पवित्र आहुतियों के माध्यम से वातावरण की शुद्धि, सकारात्मक ऊर्जा के संचार तथा पूरे परिवार के मंगल, सुख और सौभाग्य की कामना।"
        ornament="under"
      />
    ),
  },
  { id: "phone-7", node: <Feast /> },
];
