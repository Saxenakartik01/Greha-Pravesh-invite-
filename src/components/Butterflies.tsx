import { useEffect, useRef, type RefObject } from "react";

interface ButterflySpec {
  id: number;
  size: number;
  wingPrimary: string;
  wingSecondary: string;
  wingHighlight: string;
  veinColor: string;
  baseSpeed: number;
  flapSpeed: number;
  wanderFreq: number;
  phase: number;
}

const BUTTERFLIES: ButterflySpec[] = [
  {
    id: 0,
    size: 31,
    wingPrimary: "#f59e0b",
    wingSecondary: "#9a3412",
    wingHighlight: "#fef3c7",
    veinColor: "#2d1103",
    baseSpeed: 72,
    flapSpeed: 10.5,
    wanderFreq: 1.15,
    phase: 0.4,
  },
  {
    id: 1,
    size: 26,
    wingPrimary: "#be123c",
    wingSecondary: "#5c0b14",
    wingHighlight: "#fde68a",
    veinColor: "#240408",
    baseSpeed: 86,
    flapSpeed: 12.2,
    wanderFreq: 1.45,
    phase: 2.3,
  },
];

interface ButterflyState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  targetX: number;
  targetY: number;
  mode: "flying" | "landing" | "perched";
  modeTimer: number;
  nextRestAt: number;
  flapPhase: number;
}

function ButterflyArtwork({ spec }: { spec: ButterflySpec }) {
  const gradId = `bf-grad-${spec.id}`;
  const spotId = `bf-spot-${spec.id}`;
  return (
    <div
      style={{
        width: spec.size,
        height: spec.size,
        perspective: "240px",
        transformStyle: "preserve-3d",
      }}
      className="relative"
    >
      {/* Left wing */}
      <svg
        viewBox="0 0 50 100"
        data-wing="left"
        style={{
          transformOrigin: "100% 50%",
          willChange: "transform",
        }}
        className="absolute left-0 top-0 h-full w-1/2 overflow-visible drop-shadow-[0_3px_4px_rgba(32,12,4,0.28)]"
      >
        <defs>
          <radialGradient id={`${gradId}-l`} cx="82%" cy="52%" r="85%">
            <stop offset="0%" stopColor={spec.wingHighlight} stopOpacity="0.95" />
            <stop offset="32%" stopColor={spec.wingPrimary} />
            <stop offset="78%" stopColor={spec.wingSecondary} />
            <stop offset="100%" stopColor={spec.veinColor} />
          </radialGradient>
          <radialGradient id={`${spotId}-l`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={spec.wingHighlight} stopOpacity="0.95" />
            <stop offset="100%" stopColor={spec.wingHighlight} stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Forewing */}
        <path
          d="M49 43 C40 20, 19 4, 5 10 C0 14, 1 26, 6 36 C11 45, 22 49, 34 50 C42 50, 47 48, 49 47 Z"
          fill={`url(#${gradId}-l)`}
          stroke={spec.veinColor}
          strokeWidth="1.4"
          opacity="0.95"
        />
        {/* Scalloped Hindwing */}
        <path
          d="M49 49 C37 51, 20 55, 13 65 C10 70, 13 75, 16 79 C20 84, 24 89, 31 87 C38 84, 45 68, 49 54 Z"
          fill={`url(#${gradId}-l)`}
          stroke={spec.veinColor}
          strokeWidth="1.4"
          opacity="0.93"
        />
        {/* Branching veins */}
        <path
          d="M47 44 C34 33, 21 20, 8 14 M47 45 C32 39, 19 32, 7 29 M47 46 C34 45, 22 44, 13 42 M47 52 C35 58, 24 64, 15 69 M47 54 C38 64, 30 74, 24 83"
          stroke={spec.veinColor}
          strokeWidth="0.9"
          strokeOpacity="0.72"
          fill="none"
        />
        {/* Marginal wing pearls */}
        <circle cx="9" cy="14" r="1.5" fill={spec.wingHighlight} opacity="0.9" />
        <circle cx="6.5" cy="22" r="1.4" fill={spec.wingHighlight} opacity="0.85" />
        <circle cx="9" cy="31" r="1.3" fill={spec.wingHighlight} opacity="0.8" />
        <circle cx="17" cy="24" r="4.4" fill={`url(#${spotId}-l)`} />
        <circle cx="24" cy="73" r="3.6" fill={`url(#${spotId}-l)`} />
        <circle cx="18" cy="75" r="1.2" fill={spec.wingHighlight} opacity="0.8" />
      </svg>

      {/* Right wing */}
      <svg
        viewBox="0 0 50 100"
        data-wing="right"
        style={{
          transformOrigin: "0% 50%",
          willChange: "transform",
        }}
        className="absolute right-0 top-0 h-full w-1/2 overflow-visible drop-shadow-[0_3px_4px_rgba(32,12,4,0.28)]"
      >
        <defs>
          <radialGradient id={`${gradId}-r`} cx="18%" cy="52%" r="85%">
            <stop offset="0%" stopColor={spec.wingHighlight} stopOpacity="0.95" />
            <stop offset="32%" stopColor={spec.wingPrimary} />
            <stop offset="78%" stopColor={spec.wingSecondary} />
            <stop offset="100%" stopColor={spec.veinColor} />
          </radialGradient>
          <radialGradient id={`${spotId}-r`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={spec.wingHighlight} stopOpacity="0.95" />
            <stop offset="100%" stopColor={spec.wingHighlight} stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Forewing */}
        <path
          d="M1 43 C10 20, 31 4, 45 10 C50 14, 49 26, 44 36 C39 45, 28 49, 16 50 C8 50, 3 48, 1 47 Z"
          fill={`url(#${gradId}-r)`}
          stroke={spec.veinColor}
          strokeWidth="1.4"
          opacity="0.95"
        />
        {/* Scalloped Hindwing */}
        <path
          d="M1 49 C13 51, 30 55, 37 65 C40 70, 37 75, 34 79 C30 84, 26 89, 19 87 C12 84, 5 68, 1 54 Z"
          fill={`url(#${gradId}-r)`}
          stroke={spec.veinColor}
          strokeWidth="1.4"
          opacity="0.93"
        />
        {/* Branching veins */}
        <path
          d="M3 44 C16 33, 29 20, 42 14 M3 45 C18 39, 31 32, 43 29 M3 46 C16 45, 28 44, 37 42 M3 52 C15 58, 26 64, 35 69 M3 54 C12 64, 20 74, 26 83"
          stroke={spec.veinColor}
          strokeWidth="0.9"
          strokeOpacity="0.72"
          fill="none"
        />
        {/* Marginal wing pearls */}
        <circle cx="41" cy="14" r="1.5" fill={spec.wingHighlight} opacity="0.9" />
        <circle cx="43.5" cy="22" r="1.4" fill={spec.wingHighlight} opacity="0.85" />
        <circle cx="41" cy="31" r="1.3" fill={spec.wingHighlight} opacity="0.8" />
        <circle cx="33" cy="24" r="4.4" fill={`url(#${spotId}-r)`} />
        <circle cx="26" cy="73" r="3.6" fill={`url(#${spotId}-r)`} />
        <circle cx="32" cy="75" r="1.2" fill={spec.wingHighlight} opacity="0.8" />
      </svg>

      {/* Body & clubbed antennae */}
      <svg
        viewBox="0 0 24 100"
        className="pointer-events-none absolute left-1/2 top-0 h-full w-[24%] -translate-x-1/2"
      >
        <path
          d="M10.5 27 C8 19, 6 14, 3.5 11.5 M13.5 27 C16 19, 18 14, 20.5 11.5"
          stroke={spec.veinColor}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="3.2" cy="11.2" r="1.2" fill={spec.veinColor} />
        <circle cx="20.8" cy="11.2" r="1.2" fill={spec.veinColor} />
        <ellipse cx="12" cy="45" rx="3" ry="11.5" fill={spec.veinColor} />
        <ellipse cx="12" cy="66" rx="2.1" ry="14" fill={spec.veinColor} opacity="0.92" />
        <circle cx="12" cy="31" r="2.8" fill={spec.veinColor} />
        <ellipse cx="12" cy="44" rx="1.1" ry="6" fill={spec.wingHighlight} opacity="0.28" />
      </svg>
    </div>
  );
}

export default function Butterflies({
  active,
  containerRef,
}: {
  active: boolean;
  containerRef: RefObject<HTMLElement | null>;
}) {
  const elRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!active || !container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let colWidth = container.clientWidth || 360;
    let docHeight = container.scrollHeight || window.innerHeight;
    let containerTop = container.getBoundingClientRect().top + window.scrollY;

    const measureTargets = () => {
      colWidth = container.clientWidth || 360;
      docHeight = container.scrollHeight || window.innerHeight;
      const cRect = container.getBoundingClientRect();
      containerTop = cRect.top + window.scrollY;
    };

    measureTargets();

    const getVisibleBounds = () => {
      const vh = window.innerHeight || 720;
      const relTop = Math.max(0, window.scrollY - containerTop);
      const minY = Math.max(36, relTop + 44);
      const maxY = Math.min(docHeight - 44, relTop + vh - 56);
      return { minY, maxY: Math.max(minY + 80, maxY), vh };
    };

    // Keep each butterfly strictly in the left or right corner/edge zone, never in the center
    const getCornerXBounds = (idx: number) => {
      const pad = 20;
      const zoneWidth = Math.max(40, Math.min(84, colWidth * 0.19));
      if (idx % 2 === 0) {
        return { minX: pad, maxX: Math.max(pad + 16, zoneWidth) };
      }
      return {
        minX: Math.min(colWidth - pad - 16, colWidth - zoneWidth),
        maxX: colWidth - pad,
      };
    };

    const pickCornerTarget = (idx: number, minY: number, maxY: number) => {
      const { minX, maxX } = getCornerXBounds(idx);
      const spanY = maxY - minY;
      const cornerBand = Math.min(130, spanY * 0.28);
      const useTopCorner = Math.random() < 0.5;
      const targetY = useTopCorner
        ? minY + Math.random() * cornerBand
        : maxY - Math.random() * cornerBand;
      return {
        x: minX + Math.random() * Math.max(12, maxX - minX),
        y: targetY,
      };
    };

    const initBounds = getVisibleBounds();
    const states: ButterflyState[] = BUTTERFLIES.map((spec, idx) => {
      const { minX, maxX } = getCornerXBounds(idx);
      const startX = idx % 2 === 0 ? minX + 10 : maxX - 10;
      const startY =
        idx % 2 === 0
          ? initBounds.minY + 24
          : initBounds.maxY - 24;
      const initTarget = pickCornerTarget(idx, initBounds.minY, initBounds.maxY);
      return {
        x: startX,
        y: startY,
        vx: (idx % 2 === 0 ? 1 : -1) * spec.baseSpeed * 0.5,
        vy: idx % 2 === 0 ? 12 : -12,
        angle: idx % 2 === 0 ? 60 : -60,
        targetX: initTarget.x,
        targetY: initTarget.y,
        mode: "flying",
        modeTimer: 0,
        nextRestAt: 4 + idx * 2.5,
        flapPhase: spec.phase,
      };
    });

    let lastScrollY = window.scrollY;
    let isScrolling = false;
    let scrollDir = 0;
    let scrollStopTimer: number | null = null;
    let scrollSamplePending = false;

    const onScroll = () => {
      if (scrollSamplePending) return;
      scrollSamplePending = true;
      window.requestAnimationFrame(() => {
        scrollSamplePending = false;
        const currY = window.scrollY;
        const dy = currY - lastScrollY;
        if (Math.abs(dy) > 1) {
          scrollDir = dy > 0 ? 1 : -1;
          isScrolling = true;
          lastScrollY = currY;

          // Take off immediately if perched when user starts scrolling
          const { minY, maxY } = getVisibleBounds();
          states.forEach((st, idx) => {
            if (st.mode === "perched" || st.mode === "landing") {
              st.mode = "flying";
              st.modeTimer = 0;
              st.nextRestAt = 4.5 + Math.random() * 4;
            }
            // Steer smoothly toward the newly visible section's corner
            const { minX, maxX } = getCornerXBounds(idx);
            const spanY = maxY - minY;
            const cornerBand = Math.min(130, spanY * 0.28);
            st.targetX = minX + Math.random() * Math.max(12, maxX - minX);
            st.targetY =
              scrollDir > 0
                ? maxY - Math.random() * cornerBand
                : minY + Math.random() * cornerBand;
          });

          if (scrollStopTimer !== null) window.clearTimeout(scrollStopTimer);
          scrollStopTimer = window.setTimeout(() => {
            isScrolling = false;
            scrollDir = 0;
          }, 180);
        }
      });
    };

    const ro = new ResizeObserver(measureTargets);
    ro.observe(container);
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    const wingPairs = BUTTERFLIES.map((_, i) => {
      const el = elRefs.current[i];
      return {
        left: el?.querySelector<SVGElement>('[data-wing="left"]') ?? null,
        right: el?.querySelector<SVGElement>('[data-wing="right"]') ?? null,
      };
    });

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const tSec = now / 1000;
      const { minY, maxY } = getVisibleBounds();

      for (let i = 0; i < BUTTERFLIES.length; i++) {
        const spec = BUTTERFLIES[i];
        const st = states[i];
        const el = elRefs.current[i];
        if (!el) continue;

        st.modeTimer += dt;

        if (st.mode === "perched") {
          // Gently breathe wings while resting 2-4 seconds
          st.flapPhase += dt * 2.2;
          if (st.modeTimer >= st.nextRestAt) {
            st.mode = "flying";
            st.modeTimer = 0;
            st.nextRestAt = 5 + Math.random() * 5;
            const next = pickCornerTarget(i, minY, maxY);
            st.targetX = next.x;
            st.targetY = next.y;
          }
        } else {
          // Pick a corner spot to land on periodically
          if (!isScrolling && st.mode === "flying" && st.modeTimer >= st.nextRestAt) {
            const pick = pickCornerTarget(i, minY, maxY);
            st.targetX = pick.x;
            st.targetY = pick.y;
            st.mode = "landing";
            st.modeTimer = 0;
          }

          // Periodic random waypoint refresh while flying freely
          const dx = st.targetX - st.x;
          const dy = st.targetY - st.y;
          const dist = Math.hypot(dx, dy);

          if (st.mode === "landing" && dist < 12) {
            st.mode = "perched";
            st.modeTimer = 0;
            st.nextRestAt = 2 + Math.random() * 2; // 2-4s rest
            st.vx = 0;
            st.vy = 0;
          } else {
            if (st.mode === "flying" && (dist < 28 || st.targetY < minY - 40 || st.targetY > maxY + 40)) {
              const next = pickCornerTarget(i, minY, maxY);
              st.targetX = next.x;
              st.targetY = next.y;
            }

            // Smooth curved steering + organic sine wander
            const speedBoost = isScrolling ? 2.15 : 1;
            const desiredSpeed = spec.baseSpeed * speedBoost;
            const baseAngle = Math.atan2(dy, dx);
            const wander =
              Math.sin(tSec * spec.wanderFreq + spec.phase) * 0.55 +
              Math.cos(tSec * spec.wanderFreq * 0.63 + spec.phase * 1.7) * 0.35;
            const steerAngle = baseAngle + (st.mode === "landing" ? wander * 0.25 : wander);

            const targetVx = Math.cos(steerAngle) * desiredSpeed;
            const targetVy = Math.sin(steerAngle) * desiredSpeed;
            const accel = isScrolling ? 4.5 : 2.8;

            st.vx += (targetVx - st.vx) * Math.min(1, accel * dt);
            st.vy += (targetVy - st.vy) * Math.min(1, accel * dt);

            // Soft separation so butterflies can cross paths without overlapping identically
            for (let j = 0; j < states.length; j++) {
              if (i === j) continue;
              const ox = st.x - states[j].x;
              const oy = st.y - states[j].y;
              const od = Math.hypot(ox, oy);
              if (od > 1 && od < 42) {
                st.vx += (ox / od) * 38 * dt;
                st.vy += (oy / od) * 38 * dt;
              }
            }

            st.x += st.vx * dt;
            st.y += st.vy * dt;

            // Keep strictly within assigned corner/edge zone & smoothly inside document bounds
            const { minX, maxX } = getCornerXBounds(i);
            if (st.x < minX) {
              st.x = minX;
              st.vx = Math.abs(st.vx);
            } else if (st.x > maxX) {
              st.x = maxX;
              st.vx = -Math.abs(st.vx);
            }
            if (st.y < 24) {
              st.y = 24;
              st.vy = Math.abs(st.vy);
            } else if (st.y > docHeight - 28) {
              st.y = docHeight - 28;
              st.vy = -Math.abs(st.vy);
            }

            // Smoothly orient butterfly toward its flight direction
            const moveAngle = Math.atan2(st.vy, st.vx) * (180 / Math.PI) + 90;
            let angleDiff = ((moveAngle - st.angle + 540) % 360) - 180;
            st.angle += angleDiff * Math.min(1, 7 * dt);

            st.flapPhase += dt * spec.flapSpeed * (isScrolling ? 1.35 : 1);
          }
        }

        // Apply GPU-composited transforms directly to DOM
        const half = spec.size * 0.5;
        const hoverScale = st.mode === "perched" ? 0.92 : 1;
        el.style.transform = `translate3d(${(st.x - half).toFixed(1)}px, ${(st.y - half).toFixed(1)}px, 0) rotate(${st.angle.toFixed(1)}deg) scale(${hoverScale})`;

        const flapRaw = Math.sin(st.flapPhase);
        const flapAngle = st.mode === "perched" ? 18 + flapRaw * 16 : 24 + flapRaw * 48;
        const { left: leftWing, right: rightWing } = wingPairs[i];
        if (leftWing) leftWing.style.transform = `rotateY(${flapAngle.toFixed(1)}deg)`;
        if (rightWing) rightWing.style.transform = `rotateY(${(-flapAngle).toFixed(1)}deg)`;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (scrollStopTimer !== null) window.clearTimeout(scrollStopTimer);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [active, containerRef]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
    >
      {BUTTERFLIES.map((spec, idx) => (
        <div
          key={spec.id}
          ref={(node) => {
            elRefs.current[idx] = node;
          }}
          style={{ willChange: "transform" }}
          className="absolute left-0 top-0"
        >
          <ButterflyArtwork spec={spec} />
        </div>
      ))}
    </div>
  );
}
