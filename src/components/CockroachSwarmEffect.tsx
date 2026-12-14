import { useEffect, useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";

interface RoachEntity {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  angle: number;
  speed: number;
  scale: number;
  pausedUntil: number;
  status: "alive" | "squashed" | "gone";
}

function pickEdgeSpawn(width: number, height: number) {
  const edge = Math.floor(Math.random() * 3); // left, right, or bottom
  if (edge === 0) {
    return { x: -65, y: 120 + Math.random() * Math.max(220, height - 240) };
  }
  if (edge === 1) {
    return { x: width + 65, y: 120 + Math.random() * Math.max(220, height - 240) };
  }
  return { x: 80 + Math.random() * Math.max(200, width - 160), y: height + 65 };
}

function pickTarget(width: number, height: number) {
  const padX = Math.min(110, width * 0.14);
  const padTop = 110;
  const padBottom = 100;
  return {
    x: padX + Math.random() * Math.max(140, width - padX * 2),
    y: padTop + Math.random() * Math.max(140, height - padTop - padBottom),
  };
}

function RoachSvg({
  id,
  squashed,
  hovered,
}: {
  id: number;
  squashed: boolean;
  hovered: boolean;
}) {
  const uid = `r-${id}`;

  if (squashed) {
    return (
      <svg viewBox="0 0 140 160" className="w-full h-full drop-shadow-md">
        <defs>
          <radialGradient id={`${uid}-splat`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#16a34a" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#22c55e" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#15803d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="70" cy="80" r="56" fill={`url(#${uid}-splat)`} />
        <circle cx="42" cy="48" r="7" fill="#22c55e" fillOpacity="0.45" />
        <circle cx="102" cy="52" r="5.5" fill="#16a34a" fillOpacity="0.45" />
        <circle cx="96" cy="112" r="8" fill="#22c55e" fillOpacity="0.4" />
        <circle cx="39" cy="108" r="6" fill="#16a34a" fillOpacity="0.4" />
        {/* Flattened squashed body */}
        <g transform="rotate(14 70 82)">
          <ellipse cx="70" cy="84" rx="22" ry="34" fill="#3f1a08" opacity="0.88" />
          <ellipse cx="66" cy="78" rx="12" ry="22" fill="#6b2e10" opacity="0.5" />
          <path d="M55 60 L32 45 M85 60 L108 48 M54 96 L28 118 M86 96 L112 115" stroke="#3b1807" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        </g>
        <line x1="46" y1="58" x2="94" y2="106" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
        <line x1="94" y1="58" x2="46" y2="106" stroke="#dc2626" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 150 195"
      className={`w-full h-full transition-transform duration-100 ${
        hovered ? "scale-105" : ""
      }`}
      style={{
        filter:
          "drop-shadow(0 4px 4px rgba(0,0,0,0.34)) drop-shadow(0 1px 1.5px rgba(0,0,0,0.24))",
      }}
    >
      <defs>
        {/* Amber-brown pronotum shield gradient (Periplaneta americana look) */}
        <radialGradient id={`${uid}-pronotum`} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#d98a42" />
          <stop offset="48%" stopColor="#b45d22" />
          <stop offset="85%" stopColor="#5c240a" />
          <stop offset="100%" stopColor="#2e1004" />
        </radialGradient>

        {/* Glossy chestnut forewings (tegmina) */}
        <linearGradient id={`${uid}-wing-left`} x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#6c2a0d" />
          <stop offset="35%" stopColor="#8d3a12" />
          <stop offset="70%" stopColor="#622309" />
          <stop offset="100%" stopColor="#9c4a1d" stopOpacity="0.92" />
        </linearGradient>

        <linearGradient id={`${uid}-wing-right`} x1="80%" y1="0%" x2="15%" y2="100%">
          <stop offset="0%" stopColor="#5c2109" />
          <stop offset="40%" stopColor="#7a300e" />
          <stop offset="75%" stopColor="#511c07" />
          <stop offset="100%" stopColor="#8b3f16" stopOpacity="0.92" />
        </linearGradient>

        {/* Specular dorsal shine */}
        <linearGradient id={`${uid}-shine`} x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#ffedd5" stopOpacity="0.52" />
          <stop offset="50%" stopColor="#fed7aa" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Head gradient */}
        <radialGradient id={`${uid}-head`} cx="42%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#431c0a" />
          <stop offset="100%" stopColor="#1b0902" />
        </radialGradient>
      </defs>

      <g transform="translate(5, 22)">
        {/* Soft ground ambient shadow */}
        <ellipse cx="70" cy="96" rx="21" ry="42" fill="#000000" opacity="0.16" />

        {/* Long, expressive, sweeping tapering antennae */}
        <g className="roach-antenna-left">
          <path
            d="M65 38 C55 18, 38 4, 15 -10"
            fill="none"
            stroke="#5c260d"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M15 -10 C8 -14, 1 -16, -4 -16"
            fill="none"
            stroke="#78350f"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </g>
        <g className="roach-antenna-right">
          <path
            d="M75 38 C85 18, 102 4, 125 -10"
            fill="none"
            stroke="#5c260d"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M125 -10 C132 -14, 139 -16, 144 -16"
            fill="none"
            stroke="#78350f"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </g>

        {/* Maxillary palps */}
        <path d="M62 40 L55 34 L53 28" fill="none" stroke="#6b2e10" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M78 40 L85 34 L87 28" fill="none" stroke="#6b2e10" strokeWidth="1.3" strokeLinecap="round" />

        {/* ── LEFT JOINTED SPINY LEGS ── */}
        <g className="roach-leg-a">
          <path d="M56 62 L38 48 L24 31 L18 22" fill="none" stroke="#5c260d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M38 48 L24 31 L18 22" fill="none" stroke="#853b16" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M33 42 L35 37 M29 37 L24 39 M26 33 L29 29" stroke="#3b1606" strokeWidth="1" strokeLinecap="round" />
        </g>
        <g className="roach-leg-b">
          <path d="M54 78 L30 78 L16 94 L9 107" fill="none" stroke="#54210b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 78 L16 94 L9 107" fill="none" stroke="#853b16" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M25 84 L20 81 M21 89 L25 91 M17 94 L12 91 M14 99 L18 102" stroke="#3b1606" strokeWidth="1" strokeLinecap="round" />
        </g>
        <g className="roach-leg-a">
          <path d="M55 92 L30 105 L18 134 L13 156" fill="none" stroke="#4a1d09" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 105 L18 134 L13 156" fill="none" stroke="#7c3412" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M26 115 L20 113 M23 122 L28 124 M20 129 L15 127 M17 139 L22 141 M15 147 L11 145" stroke="#331204" strokeWidth="1.1" strokeLinecap="round" />
        </g>

        {/* ── RIGHT JOINTED SPINY LEGS ── */}
        <g className="roach-leg-b">
          <path d="M84 62 L102 48 L116 31 L122 22" fill="none" stroke="#5c260d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M102 48 L116 31 L122 22" fill="none" stroke="#853b16" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M107 42 L105 37 M111 37 L116 39 M114 33 L111 29" stroke="#3b1606" strokeWidth="1" strokeLinecap="round" />
        </g>
        <g className="roach-leg-a">
          <path d="M86 78 L110 78 L124 94 L131 107" fill="none" stroke="#54210b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M110 78 L124 94 L131 107" fill="none" stroke="#853b16" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M115 84 L120 81 M119 89 L115 91 M123 94 L128 91 M126 99 L122 102" stroke="#3b1606" strokeWidth="1" strokeLinecap="round" />
        </g>
        <g className="roach-leg-b">
          <path d="M85 92 L110 105 L122 134 L127 156" fill="none" stroke="#4a1d09" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M110 105 L122 134 L127 156" fill="none" stroke="#7c3412" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M114 115 L120 113 M117 122 L112 124 M120 129 L125 127 M123 139 L118 141 M125 147 L129 145" stroke="#331204" strokeWidth="1.1" strokeLinecap="round" />
        </g>

        {/* Rear Cerci */}
        <path d="M62 140 L55 157" stroke="#4a1d09" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M78 140 L85 157" stroke="#4a1d09" strokeWidth="2.3" strokeLinecap="round" />

        {/* Under-abdomen edge */}
        <ellipse cx="70" cy="103" rx="20" ry="39" fill="#3b1606" />

        {/* Head & Compound Eyes */}
        <ellipse cx="70" cy="42" rx="9" ry="7.5" fill={`url(#${uid}-head)`} />
        <ellipse cx="62.5" cy="40.5" rx="2.6" ry="3.6" fill="#0f0502" />
        <ellipse cx="77.5" cy="40.5" rx="2.6" ry="3.6" fill="#0f0502" />
        <circle cx="62" cy="39.5" r="0.8" fill="#ffffff" opacity="0.5" />
        <circle cx="77" cy="39.5" r="0.8" fill="#ffffff" opacity="0.5" />

        {/* Pronotum */}
        <path
          d="M52 57 C50 46, 58 40, 70 40 C82 40, 90 46, 88 57 C88 64, 80 67, 70 67 C60 67, 52 64, 52 57 Z"
          fill={`url(#${uid}-pronotum)`}
          stroke="#2b1004"
          strokeWidth="1"
        />
        <ellipse cx="63" cy="54" rx="5.5" ry="6.5" fill="#3a1606" opacity="0.72" />
        <ellipse cx="77" cy="54" rx="5.5" ry="6.5" fill="#3a1606" opacity="0.72" />
        <path d="M56 49 Q70 43 84 49" fill="none" stroke="#f59e0b" strokeWidth="1.2" opacity="0.35" />

        {/* Scutellum */}
        <path d="M64 66 L76 66 L70 73 Z" fill="#361405" />

        {/* Wing Covers */}
        <path
          d="M70 66 C83 66, 92 78, 91 108 C90 130, 81 146, 71 148 C68 134, 68 95, 70 66 Z"
          fill={`url(#${uid}-wing-right)`}
          stroke="#2d1004"
          strokeWidth="0.9"
        />
        <path
          d="M70 66 C57 66, 48 78, 49 108 C50 130, 59 146, 69 148 C72 134, 72 95, 70 66 Z"
          fill={`url(#${uid}-wing-left)`}
          stroke="#2d1004"
          strokeWidth="0.9"
        />

        {/* Wing Veins */}
        <g stroke="#2c0f03" strokeWidth="0.75" fill="none" opacity="0.45">
          <path d="M63 72 C56 88, 55 114, 59 138" />
          <path d="M60 84 C55 96, 53 110, 54 126" />
          <path d="M77 72 C84 88, 85 114, 81 138" />
          <path d="M80 84 C85 96, 87 110, 86 126" />
          <path d="M66 76 L62 122" />
          <path d="M74 76 L78 122" />
        </g>

        {/* Glossy Chitin Shine */}
        <path
          d="M55 72 C52 86, 53 108, 57 128 C61 112, 62 90, 62 72 Z"
          fill={`url(#${uid}-shine)`}
        />
        <ellipse cx="64" cy="48" rx="4.5" ry="2.2" fill="#fff7ed" opacity="0.32" />
      </g>
    </svg>
  );
}

export default function CockroachSwarmEffect({ enabled = true }: { enabled?: boolean }) {
  const [roaches, setRoaches] = useState<RoachEntity[]>([]);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [squashedCount, setSquashedCount] = useState(0);
  const [showClearedToast, setShowClearedToast] = useState(false);
  const roachesRef = useRef<RoachEntity[]>([]);
  const totalSpawnedRef = useRef(0);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      setRoaches([]);
      return;
    }

    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const TOTAL_ROACHES = 3;
    const spawnTimers: number[] = [];

    const spawnOne = (idx: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const start = pickEdgeSpawn(w, h);
      const target = pickTarget(w, h);
      const angle =
        (Math.atan2(target.y - start.y, target.x - start.x) * 180) / Math.PI + 90;

      const entity: RoachEntity = {
        id: idx + 1,
        x: start.x,
        y: start.y,
        targetX: target.x,
        targetY: target.y,
        angle,
        speed: 120 + Math.random() * 55,
        scale: 0.92 + Math.random() * 0.16,
        pausedUntil: 0,
        status: "alive",
      };
      totalSpawnedRef.current += 1;
      roachesRef.current = [...roachesRef.current, entity];
      setRoaches([...roachesRef.current]);
    };

    [700, 2100, 3800].slice(0, TOTAL_ROACHES).forEach((delay, idx) => {
      const t = window.setTimeout(() => spawnOne(idx), delay);
      spawnTimers.push(t);
    });

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const w = window.innerWidth;
      const h = window.innerHeight;
      let changed = false;

      roachesRef.current = roachesRef.current.map((r) => {
        if (r.status !== "alive") return r;
        changed = true;

        if (now < r.pausedUntil) {
          return r;
        }

        const dx = r.targetX - r.x;
        const dy = r.targetY - r.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 16) {
          const next = pickTarget(w, h);
          return {
            ...r,
            targetX: next.x,
            targetY: next.y,
            pausedUntil: now + (Math.random() < 0.45 ? 350 + Math.random() * 650 : 0),
          };
        }

        const step = r.speed * dt;
        const nx = r.x + (dx / dist) * step;
        const ny = r.y + (dy / dist) * step;

        const desiredAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        let diff = desiredAngle - r.angle;
        while (diff > 180) diff -= 360;
        while (diff < -180) diff += 360;
        const smoothAngle = r.angle + diff * Math.min(1, dt * 10);

        return {
          ...r,
          x: nx,
          y: ny,
          angle: smoothAngle,
        };
      });

      if (changed) {
        setRoaches([...roachesRef.current]);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      spawnTimers.forEach((t) => window.clearTimeout(t));
      window.cancelAnimationFrame(rafId);
      roachesRef.current = [];
      totalSpawnedRef.current = 0;
    };
  }, [enabled]);

  const handleSquash = (id: number) => {
    const target = roachesRef.current.find((r) => r.id === id);
    if (!target || target.status !== "alive") return;

    roachesRef.current = roachesRef.current.map((r) =>
      r.id === id ? { ...r, status: "squashed" } : r
    );
    setRoaches([...roachesRef.current]);

    const nextSquashed = squashedCount + 1;
    setSquashedCount(nextSquashed);

    if (
      totalSpawnedRef.current >= 3 &&
      roachesRef.current.every((r) => r.status !== "alive")
    ) {
      setShowClearedToast(true);
      window.setTimeout(() => setShowClearedToast(false), 3800);
    }

    window.setTimeout(() => {
      roachesRef.current = roachesRef.current.map((r) =>
        r.id === id ? { ...r, status: "gone" } : r
      );
      setRoaches([...roachesRef.current]);
    }, 650);
  };

  if (!enabled) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        {roaches.map((roach) => {
          if (roach.status === "gone") return null;
          const isSquashed = roach.status === "squashed";
          const isHovered = hoveredId === roach.id;

          return (
            <button
              key={roach.id}
              type="button"
              onClick={() => handleSquash(roach.id)}
              onMouseEnter={() => setHoveredId(roach.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === roach.id ? null : prev))}
              aria-label="Eliminate pest"
              title="Click to eliminate!"
              className={`pointer-events-auto absolute w-16 h-20 p-1 rounded-full transition-opacity duration-500 focus:outline-none ${
                isSquashed
                  ? "opacity-0 scale-110 cursor-default"
                  : "opacity-95 cursor-crosshair"
              }`}
              style={{
                left: `${roach.x}px`,
                top: `${roach.y}px`,
                transform: `translate(-50%, -50%) rotate(${roach.angle}deg) scale(${roach.scale})`,
              }}
            >
              {isHovered && !isSquashed && (
                <span className="absolute inset-1 rounded-full border-2 border-red-500/70 bg-red-500/10 animate-ping" />
              )}
              <RoachSvg id={roach.id} squashed={isSquashed} hovered={isHovered} />
            </button>
          );
        })}
      </div>

      {showClearedToast && (
        <div className="fixed bottom-6 left-5 z-50 bg-green-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-green-700 flex items-center gap-2.5 text-xs sm:text-sm font-bold animate-bounce">
          <ShieldCheck size={18} className="text-yellow-400 flex-shrink-0" />
          <span>Pest Eliminated! For 100% home protection, call PCFL.</span>
        </div>
      )}
    </>
  );
}
