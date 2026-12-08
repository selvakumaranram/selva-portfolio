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
  {
    title: "The System Design Diaries — Building We Connect from Scratch (Day 5)",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/system-design-diaries-building-we-connect-from-day-5-ramachandran-oscmc",
    description:
      "Why users kept getting logged out once We Connect went multi-server — sticky sessions vs. stateless JWT authentication, and why a shared in-memory layer becomes unavoidable at scale.",
  },
  {
    title: "The System Design Diaries — Redis: Making Applications Lightning Fast",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/system-design-diaries-building-we-connect-from-redis-ramachandran-jfrpc",
    description:
      "How an in-memory Redis layer eliminates repeated database queries — cache hits vs. misses, and what's safe to cache (profiles, feeds, trending posts) versus what isn't (financial records, live inventory).",
  },
  {
    title: "The System Design Diaries — Day 7: Cache Invalidation, the Hardest Part of Caching",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/day-8-cache-invalidation-hardest-part-caching-ramachandran-aahxc",
    description:
      "Redis speeds things up, but keeping cached data in sync with Postgres is its own problem — comparing TTL expiration, cache eviction, and cache updates as invalidation strategies.",
  },
  {
    title: "Database Replication: Scaling Reads Without Overloading PostgreSQL",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/database-replication-scaling-reads-without-postgresql-ramachandran-onbwc",
    description:
      "How read replicas took the load off a single PostgreSQL instance — distributing reads across replicas while keeping writes on the primary to scale horizontally without a hardware upgrade.",
  },
  {
    title: "The System Design Diaries — Day 10: Database Sharding, When One Database Is No Longer Enough",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/day-10-database-sharding-when-one-longer-enough-ramachandran-ny1nc",
    description:
      "Read replicas solved read scaling, but writes still bottlenecked on a single primary — sharding data across independent databases by shard key, and the cross-shard tradeoffs that come with it.",
  },
  {
    title: "Event-Driven Architecture with Kafka: Building Systems That React in Real Time",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/event-driven-architecture-kafka-building-systems-real-ramachandran-okqnc",
    description:
      "Decoupling We Connect's Post Service from feeds, notifications, search, and analytics by publishing events to Kafka instead of calling every downstream service directly — topics, partitions, consumer groups, and event replay.",
  },
  {
    title: "API Gateway: One Entry Point for Hundreds of Microservices",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/api-gateway-one-entry-point-hundreds-microservices-ramachandran-a7k7c",
    description:
      "Why client apps shouldn't talk to dozens of services directly — routing, authentication, rate limiting, and caching centralized behind a single gateway.",
  },
  {
    title: "Circuit Breaker Pattern: Keeping We Connect Alive When Services Fail",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/circuit-breaker-pattern-keeping-we-connect-alive-when-ramachandran-m9ahc",
    description:
      "How the CLOSED / OPEN / HALF-OPEN circuit breaker pattern stops one failing service — like a Recommendation Service outage — from cascading through the rest of the system.",
  },
  {
    title: "Distributed Tracing: Understanding What Happens Inside We Connect",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/distributed-tracing-understanding-what-happens-inside-ramachandran-z1unc",
    description:
      "Following a single request across 10+ microservices using trace IDs and spans — how tracing complements logs and metrics: metrics say something's wrong, logs say what happened, traces say where.",
  },
  {
    title: "CAP Theorem: Choosing the Right Trade-Off in We Connect",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/cap-theorem-choosing-right-trade-off-we-connect-ramachandran-ibeec",
    description:
      "Why 'pick two of three' oversimplifies CAP — matching consistency guarantees to the feature (strict consistency for auth, eventual consistency for feeds and likes) instead of one global choice.",
  },
  {
    title: "We Connect — Building Lightning-Fast Search with Elasticsearch",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/we-connect-building-lightning-fast-search-selvakumaran-ramachandran-rqp6c",
    description:
      "Moving search off PostgreSQL and onto Elasticsearch — inverted indexes, async indexing via Kafka, and treating search as an eventually-consistent projection of the source of truth.",
  },
  {
    title: "We Connect — SQL vs NoSQL: When Should We Move from PostgreSQL to MongoDB?",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/we-connect-sql-vs-nosql-when-should-move-from-mongodb-ramachandran-b8k3c",
    description:
      "A case for polyglot persistence over wholesale migration — PostgreSQL for relational data with strong transactions, MongoDB for flexible, document-oriented workloads.",
  },
  {
    title: "We Connect — Typeahead Search: How LinkedIn-Style Search Suggestions Work",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/we-connect-typeahead-search-how-linkedin-style-work-ramachandran-gu8cc",
    description:
      "Building low-latency search-as-you-type suggestions at scale using trie structures, Elasticsearch, and Redis caching.",
  },
  {
    title: "Rate Limiting: Protecting APIs from Traffic Spikes and Abuse",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/rate-limiting-protecting-apis-from-traffic-spikes-ramachandran-6vrgc",
    description:
      "Comparing Fixed Window, Sliding Window, Token Bucket, and Leaky Bucket algorithms, and why distributed rate limiting needs atomic, shared state enforced at the gateway.",
  },
  {
    title: "Distributed Locking: Preventing Multiple Services from Doing the Same Work",
    series: "System Design Diaries",
    date: "August 2026",
    href: "https://www.linkedin.com/pulse/distributed-locking-selvakumaran-ramachandran-67ixc",
    description:
      "Lock lifecycles, TTLs, ownership tokens, and lease renewal for coordinating work across service instances — and why locks alone don't guarantee 'exactly-once' without idempotency and fencing tokens.",
  },
  {
    title: "HLD Series — Service Discovery: How Microservices Find Each Other",
    series: "HLD Series",
    date: "2026",
    href: "https://www.linkedin.com/pulse/hld-series-service-discovery-how-microservices-find-ramachandran-y4lzc",
    description:
      "How services in a microservices architecture locate and call one another dynamically as instances scale up and down.",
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
