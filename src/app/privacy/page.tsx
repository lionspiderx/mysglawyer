import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for MySG Lawyer. Learn how we collect, use, and protect your personal information.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-navy-900 mb-4">
          Privacy Policy
        </h1>
        <p className="text-navy-500 mb-12">
          Last updated: 1 January 2026
        </p>

        <div className="prose prose-lg prose-navy max-w-none prose-headings:font-[family-name:var(--font-heading)] prose-headings:text-navy-900">
          <p>
            MySG Lawyer (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is
            committed to protecting the privacy of our clients and website
            visitors. This Privacy Policy explains how we collect, use, disclose,
            and safeguard your personal information in accordance with the
            Personal Data Protection Act 2012 (&quot;PDPA&quot;) of Singapore.
          </p>

          <h2>1. Information We Collect</h2>
          <p>We may collect the following types of personal information:</p>
          <ul>
            <li>
              <strong>Contact information:</strong> name, email address, phone
              number, and mailing address
            </li>
            <li>
              <strong>Enquiry details:</strong> information you provide when
              submitting a contact form or requesting a consultation
            </li>
            <li>
              <strong>Technical data:</strong> IP address, browser type, device
              information, and pages visited on our website
            </li>
            <li>
              <strong>Professional information:</strong> details relevant to your
              legal matter, which you provide during consultations
            </li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use your personal information for the following purposes:</p>
          <ul>
            <li>To respond to your enquiries and provide legal services</li>
            <li>To communicate with you about your legal matter</li>
            <li>To improve our website and services</li>
            <li>To comply with legal and regulatory obligations</li>
            <li>
              To send you updates about legal developments that may be relevant
              to you, where you have consented to receiving such communications
            </li>
          </ul>

          <h2>3. How We Share Your Information</h2>
          <p>
            We do not sell, rent, or trade your personal information. We may
            share your information in the following limited circumstances:
          </p>
          <ul>
            <li>
              <strong>Service providers:</strong> trusted third-party vendors who
              assist us in operating our website and delivering services, subject
              to confidentiality obligations
            </li>
            <li>
              <strong>Legal requirements:</strong> when required by law, court
              order, or regulatory authority
            </li>
            <li>
              <strong>Professional obligations:</strong> as necessary to fulfil
              our professional duties in the provision of legal services
            </li>
          </ul>

          <h2>4. Cookies</h2>
          <p>
            Our website uses cookies and similar tracking technologies to enhance
            your browsing experience. Cookies are small data files stored on your
            device that help us understand how you use our website.
          </p>
          <p>We use the following types of cookies:</p>
          <ul>
            <li>
              <strong>Essential cookies:</strong> required for the website to
              function properly
            </li>
            <li>
              <strong>Analytics cookies:</strong> help us understand website
              usage and improve our services
            </li>
          </ul>
          <p>
            You can manage your cookie preferences through your browser
            settings. Please note that disabling cookies may affect the
            functionality of our website.
          </p>

          <h2>5. Data Security</h2>
          <p>
            We implement appropriate technical and organisational measures to
            protect your personal information against unauthorised access,
            alteration, disclosure, or destruction. These measures include
            encryption, secure servers, and access controls.
          </p>
          <p>
            However, no method of transmission over the Internet or electronic
            storage is completely secure, and we cannot guarantee absolute
            security.
          </p>

          <h2>6. Your Rights</h2>
          <p>Under the PDPA, you have the right to:</p>
          <ul>
            <li>
              <strong>Access</strong> your personal data held by us
            </li>
            <li>
              <strong>Correct</strong> any inaccurate or incomplete personal data
            </li>
            <li>
              <strong>Withdraw consent</strong> for the collection, use, or
              disclosure of your personal data
            </li>
            <li>
              <strong>Request deletion</strong> of your personal data, subject to
              legal and regulatory requirements
            </li>
          </ul>
          <p>
            To exercise any of these rights, please contact us using the details
            provided below.
          </p>

          <h2>7. Retention of Data</h2>
          <p>
            We retain your personal information only for as long as necessary to
            fulfil the purposes for which it was collected, or as required by
            applicable laws and regulations. Legal files and records may be
            retained for a minimum period as required by the Legal Profession
            Act and relevant rules.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or wish to
            exercise your rights under the PDPA, please contact us:
          </p>
          <ul>
            <li>
              <strong>Address:</strong> 1 Raffles Place, #20-01, Singapore
              048616
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:info@mysglawyer.com">info@mysglawyer.com</a>
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a href="tel:+6561234567">+65 6123 4567</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
