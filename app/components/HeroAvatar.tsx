"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

const chips = [
  { label: "☕ Java", className: "top-[18%] -left-4 sm:-left-10", delay: 0 },
  { label: "⚛ React", className: "top-[8%] right-0 sm:-right-6", delay: 0.6 },
  { label: "☁ Azure", className: "bottom-[30%] -right-2 sm:-right-10", delay: 1.2 },
  { label: "▶ YouTube", className: "bottom-[16%] -left-2 sm:-left-8", delay: 1.8 },
];

/** Cartoon portrait with a glowing backdrop, 3D tilt and floating tech chips. */
export default function HeroAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
      className="relative mx-auto w-64 sm:w-80 lg:w-[22rem]"
    >
      <TiltCard max={14} glare={false}>
        <div className="relative aspect-[2/3]" style={{ transformStyle: "preserve-3d" }}>
          <div
            className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[92%] aspect-square rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, rgba(139,92,246,0.55), rgba(79,70,229,0.35) 45%, rgba(6,182,212,0.15) 70%, transparent 72%)",
              boxShadow: "0 0 80px rgba(99,102,241,0.35)",
            }}
          />
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute left-[-2%] top-[4%] w-[104%] aspect-square rounded-full border border-dashed border-cyan-400/30"
          />

          <div
            className="absolute inset-0"
            style={{
              transform: "translateZ(40px)",
              maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
            }}
          >
            <Image
              src="/avatar-cartoon.png"
              alt="Cartoon portrait of Selvakumaran Ramachandran"
              fill
              priority
              sizes="(min-width: 1024px) 352px, (min-width: 640px) 320px, 256px"
              className="object-contain object-bottom drop-shadow-[0_20px_40px_rgba(79,70,229,0.45)]"
            />
          </div>

          {chips.map((c) => (
            <motion.span
              key={c.label}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
              className={`absolute ${c.className} px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white bg-gray-900/80 border border-indigo-500/40 backdrop-blur shadow-lg shadow-indigo-900/40 whitespace-nowrap`}
            >
              {c.label}
            </motion.span>
          ))}
        </div>
      </TiltCard>
    </motion.div>
  );
}
