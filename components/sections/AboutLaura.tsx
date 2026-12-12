import Image from 'next/image';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';

const tiles = [
  { label: 'Qualified', value: 'Diploma of Finance & Mortgage Broking' },
  { label: 'Member', value: 'MFAA' },
  { label: 'Based in', value: 'Woodlands, Perth WA' },
];

export function AboutLaura() {
  return (
    <section id="about" className="border-t border-b border-line bg-card">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-20 gap-y-14 px-6 py-26">
        {/* Photos */}
        <div className="min-w-0 flex-[1_1_380px] flex flex-col gap-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#DDD4C5] bg-sand">
            <Image
              src="/images/laura-about.jpg"
              alt="Laura Cayford in a blue floral dress"
              fill
              className="object-cover object-[50%_18%]"
              sizes="(max-width: 900px) 100vw, 400px"
            />
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#DDD4C5] bg-sand">
            <Image
              src="/images/laura-clients.jpg"
              alt="Laura with happy clients in front of a sold sign"
              fill
              className="object-cover object-[50%_40%]"
              sizes="(max-width: 900px) 100vw, 400px"
            />
          </div>
        </div>

        {/* Text */}
        <div className="min-w-0 flex-[999_1_480px]">
          <Eyebrow>Meet Laura</Eyebrow>
          <SectionHeading>Hi, I&apos;m Laura Cayford.</SectionHeading>
          <p className="mt-[22px] text-lg">
            I started Laura in Finance because buying a home shouldn&apos;t feel like a maze. My job
            is to take the stress out of borrowing — explaining your options in plain English and
            doing the paperwork and the chasing for you.
          </p>
          <p className="mt-4 text-lg">
            Outside of work, my focus is my family. I understand that a home is about far more than
            the numbers, and I bring that same care to every client I work with.
          </p>
          <p className="mt-4 text-[17px] text-muted">
            With over a decade of experience in lending and finance, I&apos;ve helped hundreds of
            Western Australians find the right loan — from first home buyers taking their initial
            step onto the property ladder, to seasoned investors growing their portfolios.
          </p>

          <div className="mt-9 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-4">
            {tiles.map((t) => (
              <div key={t.label} className="rounded-2xl bg-ground p-5">
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                  {t.label}
                </div>
                <div className="mt-1.5 font-semibold">{t.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
