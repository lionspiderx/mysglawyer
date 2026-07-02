import Link from "next/link";

const practiceAreas = [
  { href: "/practice-areas/probate", label: "Probate & Estate Administration" },
  { href: "/practice-areas/employment-law", label: "Employment Law" },
  {
    href: "/practice-areas/civil-litigation",
    label: "Civil & Commercial Litigation",
  },
  { href: "/practice-areas/family-law", label: "Family Law" },
  { href: "/practice-areas/criminal-defence", label: "Criminal Defence" },
  {
    href: "/practice-areas/workplace-safety-health",
    label: "Workplace Safety & Health",
  },
];

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Our Team" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export function Footer() {
  return (
    <footer className="bg-navy-800 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold mb-4">
              MySG Lawyer
            </h3>
            <p className="text-sm text-navy-200 leading-relaxed">
              A trusted Singapore law firm providing expert legal services with
              integrity and dedication to our clients.
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4">
              Practice Areas
            </h4>
            <ul className="space-y-2">
              {practiceAreas.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-200 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-200 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4">
              Contact Us
            </h4>
            <div className="space-y-3 text-sm text-navy-200">
              <p>1 Raffles Place, #20-01<br />Singapore 048616</p>
              <p>
                <a href="tel:+6561234567" className="hover:text-gold-400 transition-colors">
                  +65 6123 4567
                </a>
              </p>
              <p>
                <a href="mailto:info@mysglawyer.com" className="hover:text-gold-400 transition-colors">
                  info@mysglawyer.com
                </a>
              </p>
              <p>Mon – Fri: 9:00 AM – 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-navy-700 text-center text-sm text-navy-300">
          &copy; {new Date().getFullYear()} MySG Lawyer. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
