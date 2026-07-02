import Link from "next/link";
import { createMetadata, faqJsonLd } from "@/lib/metadata";
import { getBlogPosts } from "@/lib/content";

export const metadata = createMetadata({
  title: "Home",
  description:
    "Singapore law firm for probate & estate administration, employment law, civil & commercial litigation, family law, criminal defence, and workplace safety & health (WSH). Book a consultation today.",
  path: "/",
  keywords: [
    "Singapore law firm",
    "probate lawyer Singapore",
    "employment lawyer Singapore",
    "litigation lawyer Singapore",
    "family lawyer Singapore",
    "criminal defence lawyer Singapore",
    "WSH lawyer Singapore",
  ],
});

const practiceAreas = [
  {
    title: "Probate & Estate Administration",
    slug: "probate",
    description:
      "Grants of Probate and Letters of Administration, estate administration, and inheritance disputes — handled efficiently for executors and families.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="M19 17V5a2 2 0 0 0-2-2H4" />
        <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
      </svg>
    ),
  },
  {
    title: "Employment Law",
    slug: "employment-law",
    description:
      "Wrongful dismissal, salary claims, retrenchment, restrictive covenants, and MOM compliance — for employees and employers alike.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <rect width="20" height="14" x="2" y="6" rx="2" />
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    title: "Civil & Commercial Litigation",
    slug: "civil-litigation",
    description:
      "Contract disputes, debt recovery, shareholder conflicts, defamation, and negligence claims — resolved by negotiation, mediation, or trial.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="M7 21h10" />
        <path d="M12 3v18" />
        <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
      </svg>
    ),
  },
  {
    title: "Family Law",
    slug: "family-law",
    description:
      "Divorce, child custody, division of matrimonial assets, maintenance, and personal protection orders — with discretion and care.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "Criminal Defence",
    slug: "criminal-defence",
    description:
      "From arrest and police investigations to bail, trial, mitigation, and appeal — vigorous defence at every stage of proceedings.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </svg>
    ),
  },
  {
    title: "Workplace Safety & Health",
    slug: "workplace-safety-health",
    description:
      "WSH Act compliance, MOM investigations, stop-work orders, and defence of WSH prosecutions after workplace accidents.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
      >
        <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1Z" />
        <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
        <path d="M4 15v-3a6 6 0 0 1 6-6" />
        <path d="M14 6a6 6 0 0 1 6 6v3" />
      </svg>
    ),
  },
];

const valueProps = [
  {
    title: "Experienced Team",
    description:
      "Our lawyers bring decades of combined experience across Singapore's courts and tribunals, with proven expertise in both courtroom advocacy and practical advisory work.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Client-First Approach",
    description:
      "We listen before we advise. Every legal strategy is tailored to your unique circumstances, goals, and budget — with transparent communication at every stage.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    title: "Proven Track Record",
    description:
      "Hundreds of successful outcomes for individuals, families, and businesses. Our results speak for themselves — and our clients keep coming back.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    quote:
      "After my father passed away, I had no idea where to start with his estate. MySG Lawyer obtained the Grant of Probate quickly, handled every bank and property transfer, and kept my siblings and me informed throughout. They made a difficult time so much easier.",
    name: "Marcus Chen",
    role: "Client — Probate & Estate Administration",
  },
  {
    quote:
      "Going through a divorce was the hardest time of my life, but my lawyer at MySG Lawyer made the process as smooth as possible. They were empathetic, responsive, and fought for a fair outcome for me and my children.",
    name: "Priya Nair",
    role: "Client — Family Law",
  },
];

const homeFaqs = [
  {
    question: "How much does it cost to hire a lawyer in Singapore?",
    answer:
      "Legal fees in Singapore vary with the type and complexity of the matter. Simple matters such as an uncontested probate application or a simplified divorce are often quoted as fixed fees, while litigation and criminal defence are usually billed by stage or hourly. We provide a clear fee estimate at your first consultation before you commit to anything.",
  },
  {
    question: "What areas of law does MySG Lawyer handle?",
    answer:
      "We focus on six practice areas: probate and estate administration, employment law, civil and commercial litigation, family law, criminal defence, and workplace safety and health (WSH) advisory and defence. This focus lets us offer deep, current expertise in each area.",
  },
  {
    question: "How quickly can I see a lawyer for an urgent matter?",
    answer:
      "For urgent matters — an arrest, a police or MOM investigation, a stop-work order, or an injunction — contact us immediately and we will arrange a same-day or next-day consultation wherever possible. For non-urgent matters, we typically schedule consultations within a few working days.",
  },
  {
    question: "Do you offer a first consultation?",
    answer:
      "Yes. We offer an initial consultation where we assess your situation, explain your options and likely outcomes, and give you a transparent estimate of costs. You decide how to proceed with no obligation.",
  },
];

export default async function HomePage() {
  const blogPosts = getBlogPosts().slice(0, 3);

  return (
    <>
      {/* FAQ structured data for answer engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(homeFaqs)),
        }}
      />

      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gold-500" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-gold-400" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 to-navy-900/90" />

        <div className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold-400">
              Singapore Law Practice
            </p>
            <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Trusted Legal Excellence{" "}
              <span className="text-gold-400">in Singapore</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200 sm:text-xl">
              We help individuals and businesses with probate &amp; estate
              administration, employment law, civil &amp; commercial
              litigation, family law, criminal defence, and workplace safety
              &amp; health — delivering results-driven counsel tailored to your
              needs.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-900 shadow-lg shadow-gold-500/20 transition hover:bg-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                Book a Consultation
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L11.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 11-1.04-1.08l3.158-2.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
              <Link
                href="/practice-areas"
                className="inline-flex items-center gap-2 rounded-md border border-navy-400 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-gold-400 hover:text-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                Our Practice Areas
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom gold accent bar */}
        <div className="h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />
      </section>

      {/* ───────────────────── Practice Areas ─────────────────── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">
              What We Do
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-navy-800 sm:text-4xl">
              Our Practice Areas
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-600">
              Six focused areas of practice covering the legal issues that
              matter most to individuals and businesses in Singapore.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/practice-areas/${area.slug}`}
                className="group relative rounded-xl border border-navy-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-lg"
              >
                <div className="mb-5 inline-flex rounded-lg bg-navy-50 p-3 text-navy-700 transition-colors group-hover:bg-gold-50 group-hover:text-gold-600">
                  {area.icon}
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-navy-800">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">
                  {area.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Learn more
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M2 8a.75.75 0 01.75-.75h8.69L8.22 4.03a.75.75 0 011.06-1.06l4.5 4.5a.75.75 0 010 1.06l-4.5 4.5a.75.75 0 01-1.06-1.06l3.22-3.22H2.75A.75.75 0 012 8z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── Why Choose Us ──────────────────── */}
      <section className="bg-navy-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">
              Our Commitment
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-navy-800 sm:text-4xl">
              Why Choose Us
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-600">
              We combine legal expertise with genuine care for every client we
              represent.
            </p>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            {valueProps.map((prop) => (
              <div key={prop.title} className="text-center">
                <div className="mx-auto mb-5 inline-flex rounded-full bg-gold-100 p-4 text-gold-700">
                  {prop.icon}
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-navy-800">
                  {prop.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-500">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── Testimonials ───────────────────── */}
      <section className="bg-navy-800 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-400">
              Client Testimonials
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What Our Clients Say
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="rounded-xl border border-navy-700 bg-navy-900/50 p-8 backdrop-blur-sm sm:p-10"
              >
                {/* Quote mark */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="mb-4 h-8 w-8 text-gold-500/60"
                >
                  <path d="M11.3 2.7c-5 1-8.8 5.2-8.8 10.3 0 2.8 1.6 5 4 5 2.2 0 4-1.8 4-4s-1.8-4-4-4c-.3 0-.6 0-.9.1C6.4 6.6 8.8 4.3 11.8 3.7l-.5-1zm11 0c-5 1-8.8 5.2-8.8 10.3 0 2.8 1.6 5 4 5 2.2 0 4-1.8 4-4s-1.8-4-4-4c-.3 0-.6 0-.9.1.8-3.5 3.2-5.8 6.2-6.4l-.5-1z" />
                </svg>
                <blockquote className="text-base leading-relaxed text-navy-200">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/20 font-[family-name:var(--font-heading)] text-sm font-bold text-gold-400">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.name}
                    </p>
                    <p className="text-xs text-navy-400">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── Common Legal Questions ──────────────── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">
              Answers Up Front
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-navy-800 sm:text-4xl">
              Common Legal Questions
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-600">
              Straight answers to the questions we hear most often.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {homeFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-navy-100 bg-white shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-5 text-lg font-semibold text-navy-900">
                  <span>{faq.question}</span>
                  <span className="ml-4 flex-shrink-0 text-2xl text-gold-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-5 leading-relaxed text-navy-600">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────── Latest Insights ─────────────────── */}
      <section className="bg-navy-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">
                From Our Blog
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-navy-800 sm:text-4xl">
                Latest Insights
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-navy-500">
                Stay informed with practical legal guidance and updates from our
                team.
              </p>
            </div>
            <Link
              href="/blog"
              className="shrink-0 text-sm font-semibold text-gold-600 transition hover:text-gold-700"
            >
              View all articles &rarr;
            </Link>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-navy-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Placeholder image area */}
                <div className="flex h-48 items-center justify-center bg-navy-50">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="h-12 w-12 text-navy-200"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="rounded-full bg-gold-50 px-3 py-1 font-medium text-gold-700">
                      {post.category}
                    </span>
                    <time dateTime={post.date} className="text-navy-400">
                      {new Date(post.date).toLocaleDateString("en-SG", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-heading)] text-lg font-semibold leading-snug text-navy-800 transition-colors group-hover:text-gold-600">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 text-sm font-medium text-gold-600 transition-colors group-hover:text-gold-700">
                    Read article &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── CTA Banner ─────────────────────── */}
      <section className="relative overflow-hidden bg-navy-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-gold-500" />
          <div className="absolute -top-16 -right-16 h-72 w-72 rounded-full bg-gold-400" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Discuss Your Legal Needs?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-300">
              Our team is here to help. Reach out for a confidential
              consultation and let us find the right path forward for you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-8 py-3.5 text-sm font-semibold text-navy-900 shadow-lg shadow-gold-500/20 transition hover:bg-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                Contact Us Today
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L11.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 11-1.04-1.08l3.158-2.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
              <Link
                href="/team"
                className="inline-flex items-center gap-2 rounded-md border border-navy-500 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-gold-400 hover:text-gold-400"
              >
                Meet Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
