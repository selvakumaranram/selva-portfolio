"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

type Channel = {
  name: string;
  handle: string;
  url: string;
  avatar: string;
  tagline: string;
  topics: string[];
  accent: { from: string; to: string; ring: string; text: string };
};

const channels: Channel[] = [
  {
    name: "Motivation and Discipline Hub",
    handle: "@motivation-discipline-hub",
    url: "https://www.youtube.com/@motivation-discipline-hub",
    avatar:
      "https://yt3.googleusercontent.com/0I7RwKZCJcL0Hps66w0ykbfBr1fkv8LNDogZiOboQgeBLpV1s4Y4N05Fb4rfS3i3wO23QXZ-cw=s240-c-k-c0x00ffffff-no-rj",
    tagline:
      "Wishes don't come true by luck. They come true by discipline. Daily Shorts on comeback stories, habit-building and goal setting.",
    topics: ["Motivation", "Discipline", "Habits", "AI for consistency"],
    accent: { from: "#f43f5e", to: "#f97316", ring: "ring-rose-500/40", text: "text-rose-400" },
  },
  {
    name: "Life of an Engineer",
    handle: "Engineering & tech life",
    url: "https://www.youtube.com/channel/UCKHINND9Go0_Xwn7R3eU1GQ",
    avatar:
      "https://yt3.googleusercontent.com/ytc/AIdro_nbpIyw9RERWWeYVcxAB1eIBIpGS09nJ0NDBVgNNe0nbEppDM0SbBGcKOhumeWeRWLvPA=s240-c-k-c0x00ffffff-no-rj",
    tagline:
      "The day-to-day of a software engineer: building, learning, career lessons and the tech behind the work.",
    topics: ["Software Engineering", "Career", "Tech", "Dev Life"],
    accent: { from: "#6366f1", to: "#06b6d4", ring: "ring-indigo-500/40", text: "text-indigo-400" },
  },
];

function YouTubeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  );
}

export default function YouTubeSection() {
  return (
    <section id="youtube" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 w-80 h-80 bg-rose-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-rose-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Beyond the code
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Content <span className="text-gradient">Creator</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            I share what I learn about discipline, growth and life as an engineer on YouTube.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {channels.map((c, i) => (
            <motion.div
              key={c.url}
              initial={{ opacity: 0, y: 40, rotateX: 25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
              style={{ transformPerspective: 1000 }}
            >
              <TiltCard max={10} className="rounded-2xl">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full rounded-2xl border border-gray-800/60 bg-gray-900/70 p-8 overflow-hidden relative"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-28 opacity-70"
                    style={{ background: `linear-gradient(135deg, ${c.accent.from}55, ${c.accent.to}22)` }}
                  />
                  <YouTubeIcon className="absolute top-5 right-5 w-8 h-8 text-red-500/90 drop-shadow-[0_0_12px_rgba(239,68,68,0.6)]" />

                  <div className="relative" style={{ transform: "translateZ(40px)" }}>
                    <div className="flex items-end gap-4 mt-6">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.avatar}
                        alt={`${c.name} channel avatar`}
                        width={88}
                        height={88}
                        className={`rounded-full ring-4 ${c.accent.ring} bg-gray-800 object-cover shrink-0`}
                        style={{ width: 88, height: 88 }}
                      />
                      <div className="pb-1 min-w-0">
                        <h3 className="text-xl font-bold text-white leading-tight">{c.name}</h3>
                        <p className={`text-sm ${c.accent.text} truncate`}>{c.handle}</p>
                      </div>
                    </div>

                    <p className="mt-6 text-gray-400 leading-relaxed">{c.tagline}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {c.topics.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs rounded-full bg-gray-800/70 border border-gray-700/50 text-gray-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex items-center gap-3">
                      <span
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-semibold shadow-lg transition-transform group-hover:scale-105"
                        style={{ background: `linear-gradient(to right, ${c.accent.from}, ${c.accent.to})` }}
                      >
                        <YouTubeIcon className="w-4 h-4" />
                        Watch &amp; Subscribe
                      </span>
                      <span className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors">
                        youtube.com ↗
                      </span>
                    </div>
                  </div>
                </a>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
