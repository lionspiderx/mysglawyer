import { notFound } from "next/navigation";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { getPracticeArea, getPracticeAreas } from "@/lib/content";
import {
  createMetadata,
  breadcrumbJsonLd,
  faqJsonLd,
  legalServiceJsonLd,
} from "@/lib/metadata";
import type { Metadata } from "next";

const iconMap: Record<string, string> = {
  scroll: "\u{1F4DC}",
  briefcase: "\u{1F4BC}",
  scale: "\u{2696}\u{FE0F}",
  heart: "\u{2764}\u{FE0F}",
  shield: "\u{1F6E1}\u{FE0F}",
  hardhat: "\u{1F477}",
};

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  const practiceAreas = getPracticeAreas();
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) return {};

  return createMetadata({
    title: `${area.title} Lawyers in Singapore`,
    description: area.description,
    path: `/practice-areas/${area.slug}`,
    keywords: [
      `${area.title} lawyer Singapore`,
      `${area.title} law firm Singapore`,
      "Singapore lawyer",
    ],
  });
}

export default async function PracticeAreaDetailPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) notFound();

  const { content } = await compileMDX({
    source: area.content,
    options: { parseFrontmatter: false },
  });

  return (
    <div>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Practice Areas", url: "/practice-areas" },
              { name: area.title, url: `/practice-areas/${area.slug}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(legalServiceJsonLd(area)),
        }}
      />
      {area.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd(area.faqs)),
          }}
        />
      )}

      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="text-5xl mb-4" role="img" aria-label={area.icon}>
            {iconMap[area.icon] || "\u{2696}\u{FE0F}"}
          </div>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold mb-6">
            {area.title}
          </h1>
          <p className="text-lg md:text-xl text-navy-200 max-w-3xl mx-auto">
            {area.description}
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="bg-navy-50 border-b border-navy-100">
        <div className="max-w-5xl mx-auto px-6 py-3">
          <nav className="text-sm text-navy-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-gold-700 transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link
              href="/practice-areas"
              className="hover:text-gold-700 transition-colors"
            >
              Practice Areas
            </Link>
            <span className="mx-2">/</span>
            <span className="text-navy-900 font-medium">{area.title}</span>
          </nav>
        </div>
      </div>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="prose prose-lg prose-navy max-w-none prose-headings:font-[family-name:var(--font-heading)] prose-headings:text-navy-900 prose-p:text-navy-700 prose-strong:text-navy-800 prose-li:text-navy-700">
            {content}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {area.faqs.length > 0 && (
        <section className="bg-navy-50 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {area.faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group bg-white border border-navy-100 rounded-xl shadow-sm"
                >
                  <summary className="flex items-center justify-between cursor-pointer px-6 py-5 text-navy-900 font-semibold text-lg list-none">
                    <span>{faq.question}</span>
                    <span className="ml-4 flex-shrink-0 text-gold-600 group-open:rotate-45 transition-transform text-2xl">
                      +
                    </span>
                  </summary>
                  <div className="px-6 pb-5 text-navy-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-4">
            Need Legal Assistance?
          </h2>
          <p className="text-navy-600 mb-8 text-lg">
            Our team is ready to help you with your {area.title.toLowerCase()}{" "}
            needs. Get in touch for a consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-gold-600 hover:bg-gold-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/practice-areas"
              className="inline-block border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              All Practice Areas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
