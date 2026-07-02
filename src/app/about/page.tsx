import { createMetadata } from "@/lib/metadata";
import Link from "next/link";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about MySG Lawyer — a trusted Singapore law firm committed to delivering exceptional legal services with integrity and professionalism.",
  path: "/about",
});

const coreValues = [
  {
    title: "Integrity",
    description:
      "We uphold the highest ethical standards in every aspect of our practice, ensuring transparency and honesty in all client interactions.",
  },
  {
    title: "Excellence",
    description:
      "We pursue excellence in legal craftsmanship, continuously refining our expertise to deliver outstanding results for our clients.",
  },
  {
    title: "Client-Centred",
    description:
      "Every client is unique. We listen, understand, and tailor our approach to meet your specific needs and objectives.",
  },
  {
    title: "Collaboration",
    description:
      "We work as a unified team, combining diverse expertise to provide comprehensive legal solutions across practice areas.",
  },
];

const achievements = [
  { figure: "20+", label: "Years of Combined Experience" },
  { figure: "1,000+", label: "Clients Served" },
  { figure: "4", label: "Core Practice Areas" },
  { figure: "98%", label: "Client Satisfaction Rate" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold mb-6">
            About MySG Lawyer
          </h1>
          <p className="text-lg md:text-xl text-navy-200 max-w-3xl mx-auto">
            A trusted Singapore law firm committed to delivering exceptional
            legal services with integrity, professionalism, and a personal
            touch.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-navy-700 leading-relaxed">
                <p>
                  Founded with a vision to make quality legal services
                  accessible to individuals and businesses in Singapore, MySG
                  Lawyer has grown from a small practice into a respected firm
                  serving clients across diverse legal needs.
                </p>
                <p>
                  Our founding partners recognised a gap in the market for a law
                  firm that combines deep legal expertise with genuine care for
                  each client&apos;s unique circumstances. From day one, we have
                  been driven by the belief that every person deserves skilled
                  legal representation, regardless of the complexity of their
                  case.
                </p>
                <p>
                  Today, our team of experienced lawyers continues to uphold
                  that founding vision, delivering results-driven legal services
                  across probate &amp; estate administration, employment law,
                  civil &amp; commercial litigation, family law, criminal
                  defence, and workplace safety &amp; health.
                </p>
              </div>
            </div>
            <div className="bg-navy-100 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <span className="text-navy-400 text-sm">Firm Photo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-6">
            Our Mission
          </h2>
          <blockquote className="text-xl md:text-2xl text-navy-800 leading-relaxed italic">
            &ldquo;To provide accessible, high-quality legal services that
            empower our clients to navigate complex legal challenges with
            confidence, while upholding the highest standards of
            professionalism and ethical practice.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="bg-white border border-navy-100 rounded-xl p-8 shadow-sm"
              >
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-navy-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-navy-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-navy-900 text-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold mb-12 text-center">
            Our Track Record
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((item) => (
              <div key={item.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gold-400 mb-2">
                  {item.figure}
                </div>
                <div className="text-navy-200 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-navy-600 mb-8 text-lg">
            Get in touch with our team to discuss how we can assist you with
            your legal needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-gold-600 hover:bg-gold-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/team"
              className="inline-block border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Meet Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
