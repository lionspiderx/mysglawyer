import { createMetadata } from "@/lib/metadata";
import { getPracticeAreas } from "@/lib/content";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Practice Areas",
  description:
    "Singapore legal services in probate & estate administration, employment law, civil & commercial litigation, family law, criminal defence, and workplace safety & health (WSH).",
  path: "/practice-areas",
  keywords: [
    "probate lawyer Singapore",
    "employment lawyer Singapore",
    "litigation lawyer Singapore",
    "family lawyer Singapore",
    "criminal defence lawyer Singapore",
    "WSH lawyer Singapore",
  ],
});

const iconMap: Record<string, string> = {
  scroll: "\u{1F4DC}",
  briefcase: "\u{1F4BC}",
  scale: "\u{2696}\u{FE0F}",
  heart: "\u{2764}\u{FE0F}",
  shield: "\u{1F6E1}\u{FE0F}",
  hardhat: "\u{1F477}",
};

export default function PracticeAreasPage() {
  const practiceAreas = getPracticeAreas();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold mb-6">
            Practice Areas
          </h1>
          <p className="text-lg md:text-xl text-navy-200 max-w-3xl mx-auto">
            Our experienced team provides expert legal services across a wide
            range of practice areas to meet the diverse needs of our clients.
          </p>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-8">
            {practiceAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/practice-areas/${area.slug}`}
                className="group bg-white border border-navy-100 rounded-xl p-8 shadow-sm hover:shadow-md hover:border-gold-300 transition-all"
              >
                <div className="text-4xl mb-4" role="img" aria-label={area.icon}>
                  {iconMap[area.icon] || "\u{2696}\u{FE0F}"}
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-navy-900 mb-3 group-hover:text-gold-700 transition-colors">
                  {area.title}
                </h2>
                <p className="text-navy-600 leading-relaxed mb-4">
                  {area.description}
                </p>
                <span className="text-gold-600 font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-navy-600 mb-8 text-lg">
            Contact us for a consultation and we will guide you to the right
            legal solution for your situation.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gold-600 hover:bg-gold-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
