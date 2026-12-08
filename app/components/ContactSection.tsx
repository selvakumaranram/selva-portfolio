"use client";

import { motion } from "framer-motion";

const contactLinks = [
  {
    label: "Email",
    value: "skumaran449@gmail.com",
    href: "mailto:skumaran449@gmail.com",
    color: "indigo",
  },
  {
    label: "LinkedIn",
    value: "selvakumaran-ramachandran",
    href: "https://www.linkedin.com/in/selvakumaran-ramachandran-b9a585b2",
    color: "violet",
  },
  {
    label: "GitHub",
    value: "selvakumaranram",
    href: "https://github.com/selvakumaranram",
    color: "cyan",
  },
  {
    label: "YouTube",
    value: "Motivation and Discipline Hub",
    href: "https://www.youtube.com/@motivation-discipline-hub",
    color: "rose",
  },
  {
    label: "YouTube",
    value: "Life of an Engineer",
    href: "https://www.youtube.com/channel/UCKHINND9Go0_Xwn7R3eU1GQ",
    color: "rose",
  },
  {
    label: "Scaler",
    value: "Academy Profile",
    href: "https://scaler.com/academy/profile",
    color: "emerald",
  },
];

const colorMap: Record<string, string> = {
  indigo: "hover:border-indigo-500/40 hover:text-indigo-400",
  violet: "hover:border-violet-500/40 hover:text-violet-400",
  cyan: "hover:border-cyan-500/40 hover:text-cyan-400",
  emerald: "hover:border-emerald-500/40 hover:text-emerald-400",
  rose: "hover:border-rose-500/40 hover:text-rose-400",
};

export default function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Let&apos;s connect
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Open to new opportunities — reach out through any of these channels.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`flex items-center justify-between bg-gray-900/60 border border-gray-800/60 rounded-xl p-5 text-gray-300 transition-colors ${colorMap[link.color]}`}
            >
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">{link.label}</p>
                <p className="text-sm">{link.value}</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
          ))}
        </div>

        <motion.a
          href="/SK_JAVA_DEVELOPER.pdf"
          download
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="block w-full text-center text-white font-medium py-4 rounded-xl"
          style={{ background: "linear-gradient(to right, #4f46e5, #7c3aed)" }}
        >
          ⬇ Download Resume
        </motion.a>

        <p className="mt-10 text-center text-sm text-gray-600">
          Chennai, Tamil Nadu, India · © {new Date().getFullYear()} Selvakumaran Ramachandran
        </p>
      </div>
    </section>
  );
}
