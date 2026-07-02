import type { Metadata } from "next";
import type { BlogPost, PracticeArea, TeamMember } from "@/lib/content";

export const SITE_URL = "https://mysglawyer.com";
export const SITE_NAME = "MySG Lawyer";
export const SITE_PHONE = "+65 6123 4567";
export const SITE_EMAIL = "info@mysglawyer.com";

const PRACTICE_AREA_NAMES = [
  "Probate & Estate Administration",
  "Employment Law",
  "Civil & Commercial Litigation",
  "Family Law",
  "Criminal Defence",
  "Workplace Safety & Health",
];

export function createMetadata({
  title,
  description,
  path = "",
  keywords,
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title === "Home" ? `${SITE_NAME} | Singapore Law Firm` : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;

  return {
    title: fullTitle,
    description,
    keywords,
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_SG",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

const organizationRef = {
  "@type": "LegalService",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
};

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    description:
      "Singapore law firm providing legal advice and representation in probate and estate administration, employment law, civil and commercial litigation, family law, criminal defence, and workplace safety and health (WSH) matters.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1 Raffles Place, #20-01",
      addressLocality: "Singapore",
      postalCode: "048616",
      addressCountry: "SG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 1.2847,
      longitude: 103.8511,
    },
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    priceRange: "$$",
    currenciesAccepted: "SGD",
    areaServed: {
      "@type": "Country",
      name: "Singapore",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    knowsAbout: PRACTICE_AREA_NAMES,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Legal Services",
      itemListElement: PRACTICE_AREA_NAMES.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          serviceType: name,
          areaServed: "Singapore",
        },
      })),
    },
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-SG",
    publisher: organizationRef,
  };
}

export function legalServiceJsonLd(area: PracticeArea) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/practice-areas/${area.slug}#service`,
    name: `${area.title} — Singapore`,
    serviceType: area.title,
    description: area.description,
    url: `${SITE_URL}/practice-areas/${area.slug}`,
    provider: organizationRef,
    areaServed: {
      "@type": "Country",
      name: "Singapore",
    },
  };
}

export function attorneyJsonLd(member: TeamMember) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/team/${member.slug}#person`,
    name: member.name,
    jobTitle: member.title,
    url: `${SITE_URL}/team/${member.slug}`,
    email: member.email || undefined,
    telephone: member.phone || undefined,
    worksFor: organizationRef,
    knowsAbout: member.practiceAreas,
    alumniOf: member.education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu,
    })),
    hasCredential: member.barAdmissions.map((admission) => ({
      "@type": "EducationalOccupationalCredential",
      name: admission,
    })),
  };
}

export function blogPostingJsonLd(post: BlogPost, authorName?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en-SG",
    keywords: post.tags.join(", "),
    articleSection: post.category,
    author: authorName
      ? { "@type": "Person", name: authorName }
      : organizationRef,
    publisher: organizationRef,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
