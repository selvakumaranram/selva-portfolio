import type { Metadata } from "next";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Writing - Selvakumaran Ramachandran",
  description:
    "Articles on system design, backend engineering, and AI-assisted development by Selvakumaran Ramachandran.",
};

type Article = {
  title: string;
  description: string;
  href: string;
  date: string;
  series?: string;
};

const articles: Article[] = [
  {
    title: "The System Design Diaries — Building We Connect from Scratch (Day 4)",
    series: "System Design Diaries",
    date: "July 2026",
    href: "https://www.linkedin.com/pulse/system-design-diaries-building-we-connect-from-day-4-ramachandran-pujic",
    description:
      "How a social app scales from 500 users on one server to 100,000+ concurrent users — vertical vs. horizontal scaling, load balancer algorithms, health checks, and the session-consistency problem horizontal scaling creates.",
  },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
              Writing
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Articles & <span className="text-gradient">Notes</span>
            </h1>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">
              Long-form writing lives on LinkedIn — this page links out to everything
              I&apos;ve published.
            </p>
          </div>

          <div className="space-y-4">
            {articles.map((a) => (
              <a
                key={a.href}
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gray-900/60 border border-gray-800/60 rounded-xl p-6 hover:border-indigo-500/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    {a.series && (
                      <p className="text-xs text-indigo-400 uppercase tracking-widest mb-2">
                        {a.series}
                      </p>
                    )}
                    <h2 className="text-lg font-semibold text-white mb-2">{a.title}</h2>
                    <p className="text-sm text-gray-500 leading-relaxed">{a.description}</p>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-gray-500 shrink-0 mt-1"
                  >
                    <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="mt-4 text-xs text-gray-600">{a.date} · Read on LinkedIn</p>
              </a>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://www.linkedin.com/in/selvakumaran-ramachandran-b9a585b2"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-indigo-400 transition-colors"
            >
              See all articles on LinkedIn →
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
