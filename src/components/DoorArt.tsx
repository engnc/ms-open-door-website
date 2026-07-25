"use client";

import { motion, useReducedMotion } from "framer-motion";

// An original illustrated scene: a dark room, a door swinging open on its
// right-hand hinge, and a warm desert-at-dusk landscape revealed beyond it,
// with light spilling across the floor as the door opens.
//
// The static scene (room, landscape, frame) lives in the SVG below. The
// door itself is a separate HTML layer: SVG doesn't honor the parent's CSS
// `perspective`, so a 3D rotateY inside <svg> renders as a flat mirror-flip
// past 90deg instead of swinging away — plain HTML elements don't have that
// limitation.
export default function DoorArt({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  const panelTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 1.7, delay: 0.4, ease: [0.65, 0, 0.35, 1] as const };

  const glowTransition = (delay: number) =>
    reduceMotion
      ? { duration: 0 }
      : { duration: 1.4, delay: 0.55 + delay, ease: "easeOut" as const };

  return (
    <div
      className={`relative w-full overflow-hidden border border-border-strong bg-[#0b0906] ${className}`}
      style={{ aspectRatio: "460 / 680", perspective: "1400px" }}
      role="img"
      aria-label="Aralık açılan bir kapıdan görünen, güneşin alçaldığı bir çöl ve dağ manzarası"
    >
      <svg
        viewBox="0 0 460 680"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="roomWall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#221c14" />
            <stop offset="55%" stopColor="#14100b" />
            <stop offset="100%" stopColor="#070604" />
          </linearGradient>
          <linearGradient id="roomFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c0a07" />
            <stop offset="100%" stopColor="#020202" />
          </linearGradient>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c7ab85" />
            <stop offset="45%" stopColor="#e7d3ab" />
            <stop offset="100%" stopColor="#f8ecd6" />
          </linearGradient>
          <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e6d2ac" />
            <stop offset="100%" stopColor="#a98a63" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffaf0" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#f6d99a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f6d99a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="floorLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3e3bf" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f3e3bf" stopOpacity="0" />
          </linearGradient>
          <clipPath id="doorway">
            <rect x="120" y="78" width="176" height="352" />
          </clipPath>
          <filter id="softBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* room */}
        <rect width="460" height="680" fill="url(#roomWall)" />
        <rect y="430" width="460" height="250" fill="url(#roomFloor)" />

        {/* faint brand sunburst on the wall, echoing the manifesto motif */}
        <g opacity="0.07" stroke="#f6ead2" strokeWidth="6">
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={i} x1="208" y1="40" x2={40 + i * 63} y2="-40" />
          ))}
        </g>

        {/* floor light spill, revealed as the door opens */}
        <motion.polygon
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={glowTransition(0.35)}
          points="120,428 296,428 372,644 46,644"
          fill="url(#floorLight)"
          filter="url(#softBlur)"
        />

        {/* landscape, visible only through the doorway */}
        <g clipPath="url(#doorway)">
          <rect x="120" y="78" width="176" height="352" fill="url(#sky)" />
          <rect x="120" y="298" width="176" height="132" fill="url(#ground)" />

          <motion.circle
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={glowTransition(0)}
            cx="214"
            cy="292"
            r="46"
            fill="url(#sunGlow)"
          />
          <motion.circle
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={glowTransition(0.1)}
            cx="214"
            cy="292"
            r="11"
            fill="#fffaf0"
          />

          <path
            d="M120,300 L148,254 L172,288 L200,238 L226,282 L252,248 L278,286 L296,300 Z"
            fill="#8d7a5e"
            opacity="0.45"
          />
          <path
            d="M120,300 L138,278 L160,300 L182,264 L206,300 L228,272 L250,300 L296,300 Z"
            fill="#5c4d38"
            opacity="0.7"
          />

          {[314, 340, 366, 392, 414].map((y, i) => (
            <line
              key={y}
              x1="120"
              y1={y}
              x2="296"
              y2={y}
              stroke="#5c4d38"
              strokeOpacity={0.12 - i * 0.015}
              strokeWidth="2"
            />
          ))}
        </g>

        {/* door frame */}
        <rect
          x="120"
          y="78"
          width="176"
          height="352"
          fill="none"
          stroke="#040302"
          strokeWidth="5"
        />
      </svg>

      {/* the door itself, hinged on the right, swinging open */}
      <motion.div
        initial={{ rotateY: reduceMotion ? -108 : 0 }}
        animate={{ rotateY: -108 }}
        transition={panelTransition}
        style={{
          position: "absolute",
          left: `${(114 / 460) * 100}%`,
          top: `${(74 / 680) * 100}%`,
          width: `${(184 / 460) * 100}%`,
          height: `${(360 / 680) * 100}%`,
          transformOrigin: "right center",
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
          background:
            "linear-gradient(115deg, #231b12 0%, #130f0a 55%, #050403 100%)",
          boxShadow: "inset 1.5px 0 0 rgba(0,0,0,0.6)",
        }}
      >
        <span
          className="absolute left-0 top-0 h-full w-[6%]"
          style={{
            background:
              "linear-gradient(90deg, rgba(246,217,154,0.5), rgba(246,217,154,0))",
          }}
        />
        <span className="absolute left-[10%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#c9b78f]" />
      </motion.div>

      <div className="paper-noise pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay" />
    </div>
  );
}
