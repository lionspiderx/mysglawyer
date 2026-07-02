import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Terms of Use",
  description:
    "Terms of use for the MySG Lawyer website. Please read these terms carefully before using our website.",
  path: "/terms",
});

export default function TermsOfUsePage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-navy-900 mb-4">
          Terms of Use
        </h1>
        <p className="text-navy-500 mb-12">
          Last updated: 1 January 2026
        </p>

        <div className="prose prose-lg prose-navy max-w-none prose-headings:font-[family-name:var(--font-heading)] prose-headings:text-navy-900">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using the MySG Lawyer website
            (&quot;Website&quot;), you agree to be bound by these Terms of Use.
            If you do not agree with any part of these terms, you must not use
            this Website.
          </p>
          <p>
            We reserve the right to modify these terms at any time. Changes will
            be effective immediately upon posting on this page. Your continued
            use of the Website after any changes constitutes acceptance of the
            revised terms.
          </p>

          <h2>2. Description of Services</h2>
          <p>
            MySG Lawyer is a Singapore law firm providing legal services in
            probate &amp; estate administration, employment law, civil &amp;
            commercial litigation, family law, criminal defence, workplace
            safety &amp; health, and related areas. This Website provides general information about our
            firm, our practice areas, and legal topics of interest.
          </p>
          <p>
            The information on this Website is provided for general
            informational purposes only and does not constitute legal advice. No
            solicitor-client relationship is created by your use of this Website
            or by any communication through it.
          </p>

          <h2>3. No Legal Advice</h2>
          <p>
            The content on this Website, including blog posts, articles, and
            practice area descriptions, is intended for general informational
            purposes only. It should not be relied upon as legal advice for any
            specific matter.
          </p>
          <p>
            Legal advice can only be given after a formal engagement and with
            full knowledge of the specific facts and circumstances of your
            matter. We strongly recommend that you seek professional legal advice
            before acting on any information contained on this Website.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>
            All content on this Website, including text, graphics, logos, images,
            and software, is the property of MySG Lawyer or its content
            suppliers and is protected by Singapore and international copyright
            laws.
          </p>
          <p>
            You may not reproduce, distribute, modify, or create derivative
            works from any content on this Website without our prior written
            consent.
          </p>

          <h2>5. Disclaimers</h2>
          <p>
            This Website and its content are provided on an &quot;as is&quot; and
            &quot;as available&quot; basis, without warranties of any kind,
            either express or implied. We do not warrant that:
          </p>
          <ul>
            <li>The Website will be uninterrupted, timely, secure, or error-free</li>
            <li>The information on the Website is accurate, complete, or current</li>
            <li>Any defects in the Website will be corrected</li>
          </ul>
          <p>
            While we strive to keep the information on this Website up to date,
            laws and regulations change frequently, and the information may not
            reflect the most current legal developments.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, MySG Lawyer shall not be
            liable for any direct, indirect, incidental, special, consequential,
            or punitive damages arising out of or relating to your use of, or
            inability to use, this Website or any content on it.
          </p>
          <p>
            This limitation applies whether the claim is based on warranty,
            contract, tort, negligence, strict liability, or any other legal
            theory, even if we have been advised of the possibility of such
            damages.
          </p>

          <h2>7. Third-Party Links</h2>
          <p>
            This Website may contain links to third-party websites. These links
            are provided for your convenience only. We have no control over the
            content of linked websites and accept no responsibility for them or
            for any loss or damage that may arise from your use of them.
          </p>

          <h2>8. Privacy</h2>
          <p>
            Your use of this Website is also governed by our{" "}
            <a href="/privacy">Privacy Policy</a>, which is incorporated into
            these Terms of Use by reference.
          </p>

          <h2>9. Governing Law</h2>
          <p>
            These Terms of Use are governed by and construed in accordance with
            the laws of the Republic of Singapore. Any disputes arising out of
            or in connection with these terms shall be subject to the exclusive
            jurisdiction of the courts of Singapore.
          </p>

          <h2>10. Contact Us</h2>
          <p>
            If you have any questions about these Terms of Use, please contact
            us:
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
