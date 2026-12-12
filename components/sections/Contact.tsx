import { Phone, Mail, MapPin } from 'lucide-react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { site } from '@/lib/site';
import { ContactForm } from '@/components/sections/ContactForm';

export function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-card">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-x-20 gap-y-14 px-6 py-26">
        {/* Left column */}
        <div className="min-w-0 flex-[1_1_340px]">
          <Eyebrow>Get in touch</Eyebrow>
          <SectionHeading>Let&apos;s find the right loan for you.</SectionHeading>
          <p className="mt-5 mb-9 text-[17px] text-muted">
            Send a few details and I&apos;ll be in touch within one business day. There&apos;s no
            cost to you — I&apos;m paid by the lender once your loan settles.
          </p>

          <div className="flex flex-col gap-[22px]">
            <div className="flex items-start gap-4">
              <Phone aria-hidden size={24} strokeWidth={1.5} className="text-brass-text" />
              <div>
                <div className="text-[13px] text-muted">Phone</div>
                <a
                  href={site.phoneHref}
                  className="text-lg font-semibold text-ink no-underline hover:text-brass-text"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail aria-hidden size={24} strokeWidth={1.5} className="text-brass-text" />
              <div>
                <div className="text-[13px] text-muted">Email</div>
                <a
                  href={`mailto:${site.email}`}
                  className="text-lg font-semibold text-ink no-underline hover:text-brass-text"
                >
                  {site.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin aria-hidden size={24} strokeWidth={1.5} className="text-brass-text" />
              <div>
                <div className="text-[13px] text-muted">Based in</div>
                <div className="text-lg font-semibold">{site.location}</div>
                <div className="text-[15px] text-muted">
                  Appointments across Perth, online or over coffee
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column — form */}
        <div className="min-w-0 flex-[999_1_480px]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
