import { createMetadata } from "@/lib/metadata";
import { ContactForm } from "@/components/ContactForm";

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Get in touch with MySG Lawyer. Contact our Singapore law firm for advice on probate, employment law, litigation, family law, criminal defence, and workplace safety & health.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-navy-600 max-w-2xl mx-auto">
            We are here to help. Reach out to schedule a consultation or learn
            more about how we can assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-navy-900 mb-6">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Office Info & Map */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-navy-900 mb-6">
                Our Office
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gold-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900">Address</h3>
                    <p className="text-navy-600">
                      1 Raffles Place, #20-01
                      <br />
                      Singapore 048616
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gold-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900">Phone</h3>
                    <p className="text-navy-600">
                      <a
                        href="tel:+6561234567"
                        className="hover:text-gold-700 transition-colors"
                      >
                        +65 6123 4567
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gold-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900">Email</h3>
                    <p className="text-navy-600">
                      <a
                        href="mailto:info@mysglawyer.com"
                        className="hover:text-gold-700 transition-colors"
                      >
                        info@mysglawyer.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gold-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900">
                      Office Hours
                    </h3>
                    <p className="text-navy-600">
                      Monday &ndash; Friday: 9:00 AM &ndash; 6:00 PM
                      <br />
                      Saturday: 9:00 AM &ndash; 1:00 PM
                      <br />
                      Sunday &amp; Public Holidays: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="w-full h-72 bg-navy-100 flex items-center justify-center">
                <div className="text-center">
                  <svg
                    className="w-12 h-12 text-navy-400 mx-auto mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p className="text-navy-500 font-medium text-lg">Map</p>
                  <p className="text-navy-400 text-sm mt-1">
                    1 Raffles Place, Singapore 048616
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
