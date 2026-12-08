"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/#home", hash: "#home" },
  { label: "About", href: "/#about", hash: "#about" },
  { label: "Skills", href: "/#skills", hash: "#skills" },
  { label: "Experience", href: "/#experience", hash: "#experience" },
  { label: "Projects", href: "/#projects", hash: "#projects" },
  { label: "Expertise", href: "/#expertise", hash: "#expertise" },
  { label: "YouTube", href: "/#youtube", hash: "#youtube" },
  { label: "Contact", href: "/#contact", hash: "#contact" },
];

/** Fast scroll to a section (~350ms) instead of the browser's slow smooth scroll. */
function scrollToHash(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return false;
  const start = window.scrollY;
  const target = el.getBoundingClientRect().top + start - 72;
  const distance = target - start;
  const duration = Math.min(450, 200 + Math.abs(distance) / 20);
  const t0 = performance.now();
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / duration);
    window.scrollTo(0, start + distance * ease(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  history.replaceState(null, "", hash);
  return true;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.hash))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-gray-950/90 backdrop-blur-md border-b border-gray-800/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/#home" className="flex items-center gap-2">
            <span className="text-xl font-bold text-gradient">SK</span>
            <span className="hidden sm:inline text-sm text-gray-300">
              · Full Stack Engineer
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (scrollToHash(link.hash)) {
                    e.preventDefault();
                    setActive(link.hash);
                  }
                }}
                className={`relative px-3 py-2 text-sm transition-colors ${
                  active === link.hash
                    ? "text-indigo-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {link.label}
                {active === link.hash && (
                  <motion.span
                    layoutId="navIndicator"
                    className="absolute left-3 right-3 -bottom-px h-px bg-indigo-400"
                  />
                )}
              </Link>
            ))}
            <Link
              href="/blog"
              className="px-3 py-2 text-sm text-gray-400 hover:text-gray-200 transition-colors"
            >
              Blog
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/SK_JAVA_DEVELOPER.pdf"
              download
              className="hidden sm:inline-flex bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
            >
              Resume
            </a>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden text-gray-300 p-2"
              aria-label="Toggle menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-gray-950/95 backdrop-blur-md border-b border-gray-800/50"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (scrollToHash(link.hash)) {
                      e.preventDefault();
                      setActive(link.hash);
                    }
                  }}
                  className={`px-3 py-2 text-sm rounded-lg ${
                    active === link.hash
                      ? "text-indigo-400 bg-gray-900/60"
                      : "text-gray-400"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/blog"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-sm rounded-lg text-gray-400"
              >
                Blog
              </Link>
              <a
                href="/SK_JAVA_DEVELOPER.pdf"
                download
                className="mt-2 text-center bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-full"
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
