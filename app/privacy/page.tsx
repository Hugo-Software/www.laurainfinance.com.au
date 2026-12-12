import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy | Laura in Finance',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[800px] px-6 py-20">
      <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.08]">
        Privacy policy
      </h1>

      <div className="mt-10 space-y-8 text-[17px] leading-relaxed text-ink">
        <section>
          <h2 className="font-serif text-2xl font-normal">Introduction</h2>
          <p className="mt-3 text-muted">
            {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is committed to
            protecting the privacy of your personal information. This policy explains how we
            collect, use, disclose and safeguard the information you provide when you visit our
            website or enquire about our services.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">Information we collect</h2>
          <p className="mt-3 text-muted">
            We may collect personal information such as your name, email address, phone number and
            details about your financial situation when you submit an enquiry through our website,
            phone us, or meet with us. We only collect information that is necessary to assist you
            with your lending needs.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">How we use your information</h2>
          <p className="mt-3 text-muted">
            We use your personal information to respond to your enquiry, provide mortgage broking
            services, communicate with you about your loan, and comply with our legal and regulatory
            obligations. We will not use your information for any purpose other than what you have
            consented to.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">Sharing your information</h2>
          <p className="mt-3 text-muted">
            We may share your information with lenders, our licensee, and other parties involved in
            processing your loan application. We will not sell, rent or trade your personal
            information to any third party for marketing purposes.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">Data security</h2>
          <p className="mt-3 text-muted">
            We take reasonable steps to protect the personal information we hold from misuse,
            interference, loss, and unauthorised access, modification or disclosure. Electronic data
            is stored securely and access is restricted to authorised personnel.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">Your rights</h2>
          <p className="mt-3 text-muted">
            You have the right to access and correct the personal information we hold about you. If
            you would like to do so, or if you have any questions about our privacy practices,
            please contact us at{' '}
            <a href={`mailto:${site.email}`} className="text-ink underline">
              {site.email}
            </a>{' '}
            or call{' '}
            <a href={site.phoneHref} className="text-ink underline">
              {site.phoneDisplay}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-normal">Changes to this policy</h2>
          <p className="mt-3 text-muted">
            We may update this privacy policy from time to time. Any changes will be posted on this
            page. This policy was last updated in December 2026.
          </p>
        </section>
      </div>
    </div>
  );
}
