import { createMetadata } from "@/lib/metadata";
import { getTeamMembers } from "@/lib/content";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Our Team",
  description:
    "Meet the experienced lawyers at MySG Lawyer. Our team provides expert counsel across probate, employment law, litigation, family law, criminal defence, and workplace safety & health.",
  path: "/team",
});

export default function TeamPage() {
  const teamMembers = getTeamMembers();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold mb-6">
            Our Team
          </h1>
          <p className="text-lg md:text-xl text-navy-200 max-w-3xl mx-auto">
            Meet the experienced lawyers who are dedicated to achieving the best
            outcomes for our clients.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <Link
                key={member.slug}
                href={`/team/${member.slug}`}
                className="group bg-white border border-navy-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-gold-300 transition-all"
              >
                {/* Photo Placeholder */}
                <div className="aspect-[4/3] bg-navy-200 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-navy-300 flex items-center justify-center">
                    <span className="text-3xl font-bold text-navy-500">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-navy-900 group-hover:text-gold-700 transition-colors">
                    {member.name}
                  </h2>
                  <p className="text-gold-700 font-medium mt-1">
                    {member.title}
                  </p>
                  {member.practiceAreas.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {member.practiceAreas.map((area) => (
                        <span
                          key={area}
                          className="text-xs bg-navy-50 text-navy-600 px-2 py-1 rounded-full"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="mt-4 text-gold-600 font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    View Profile
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-4">
            Work With Our Team
          </h2>
          <p className="text-navy-600 mb-8 text-lg">
            Get in touch to schedule a consultation with one of our experienced
            lawyers.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gold-600 hover:bg-gold-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
