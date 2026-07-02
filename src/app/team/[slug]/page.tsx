import { notFound } from "next/navigation";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { getTeamMember, getTeamMembers } from "@/lib/content";
import {
  createMetadata,
  breadcrumbJsonLd,
  attorneyJsonLd,
} from "@/lib/metadata";
import type { Metadata } from "next";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  const teamMembers = getTeamMembers();
  return teamMembers.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMember(slug);
  if (!member) return {};

  return createMetadata({
    title: `${member.name} — ${member.title}`,
    description: `Learn more about ${member.name}, ${member.title} at MySG Lawyer. ${member.practiceAreas.join(", ")}.`,
    path: `/team/${member.slug}`,
  });
}

export default async function TeamMemberDetailPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const member = getTeamMember(slug);
  if (!member) notFound();

  const { content } = await compileMDX({
    source: member.content,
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
              { name: "Our Team", url: "/team" },
              { name: member.name, url: `/team/${member.slug}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(attorneyJsonLd(member)),
        }}
      />

      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Photo Placeholder */}
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-navy-700 flex items-center justify-center flex-shrink-0">
              <span className="text-4xl md:text-5xl font-bold text-navy-400">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </span>
            </div>
            <div className="text-center md:text-left">
              <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold mb-2">
                {member.name}
              </h1>
              <p className="text-xl text-gold-400 font-medium">
                {member.title}
              </p>
              {member.practiceAreas.length > 0 && (
                <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
                  {member.practiceAreas.map((area) => (
                    <span
                      key={area}
                      className="text-sm bg-navy-800 text-navy-200 px-3 py-1 rounded-full"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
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
              href="/team"
              className="hover:text-gold-700 transition-colors"
            >
              Our Team
            </Link>
            <span className="mx-2">/</span>
            <span className="text-navy-900 font-medium">{member.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div className="md:col-span-1 space-y-8">
              {/* Contact Info */}
              <div className="bg-white border border-navy-100 rounded-xl p-6 shadow-sm">
                <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-navy-900 mb-4">
                  Contact
                </h2>
                <div className="space-y-3">
                  {member.email && (
                    <div>
                      <p className="text-xs text-navy-400 uppercase tracking-wide font-medium">
                        Email
                      </p>
                      <a
                        href={`mailto:${member.email}`}
                        className="text-navy-700 hover:text-gold-700 transition-colors text-sm"
                      >
                        {member.email}
                      </a>
                    </div>
                  )}
                  {member.phone && (
                    <div>
                      <p className="text-xs text-navy-400 uppercase tracking-wide font-medium">
                        Phone
                      </p>
                      <a
                        href={`tel:${member.phone.replace(/\s/g, "")}`}
                        className="text-navy-700 hover:text-gold-700 transition-colors text-sm"
                      >
                        {member.phone}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Education */}
              {member.education.length > 0 && (
                <div className="bg-white border border-navy-100 rounded-xl p-6 shadow-sm">
                  <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-navy-900 mb-4">
                    Education
                  </h2>
                  <ul className="space-y-2">
                    {member.education.map((edu, index) => (
                      <li
                        key={index}
                        className="text-navy-600 text-sm leading-relaxed"
                      >
                        {edu}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Bar Admissions */}
              {member.barAdmissions.length > 0 && (
                <div className="bg-white border border-navy-100 rounded-xl p-6 shadow-sm">
                  <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-navy-900 mb-4">
                    Bar Admissions
                  </h2>
                  <ul className="space-y-2">
                    {member.barAdmissions.map((admission, index) => (
                      <li
                        key={index}
                        className="text-navy-600 text-sm leading-relaxed"
                      >
                        {admission}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Practice Areas */}
              {member.practiceAreas.length > 0 && (
                <div className="bg-white border border-navy-100 rounded-xl p-6 shadow-sm">
                  <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-navy-900 mb-4">
                    Practice Areas
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {member.practiceAreas.map((area) => (
                      <span
                        key={area}
                        className="text-sm bg-navy-50 text-navy-700 px-3 py-1 rounded-full"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bio Content */}
            <div className="md:col-span-2">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-8">
                About {member.name.split(" ")[0]}
              </h2>
              <div className="prose prose-lg prose-navy max-w-none prose-headings:font-[family-name:var(--font-heading)] prose-headings:text-navy-900 prose-p:text-navy-700 prose-strong:text-navy-800 prose-li:text-navy-700">
                {content}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-900 mb-4">
            Schedule a Consultation
          </h2>
          <p className="text-navy-600 mb-8 text-lg">
            Get in touch with {member.name.split(" ")[0]} to discuss how we can
            assist you with your legal needs.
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
              Back to Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
