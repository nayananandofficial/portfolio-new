import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/constants';
import { siteUrl } from '@/lib/site';
import { deliveryEnabled } from '@/lib/enquiryDelivery';
import { services, startingPrice, terms } from './catalogue';
import { Actions, Enquiries } from './Enquiries';
import styles from './services.module.css';

const title = 'Web development services';
const description = `Landing pages from ${startingPrice} for India and international clients respectively. Compare business websites, custom apps and website improvements.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/services' },
  openGraph: { title, description, url: siteUrl('/services'), type: 'website', images: [siteUrl('/images/meteor/meteor-img1.webp')] },
  twitter: { card: 'summary_large_image', title, description, images: [siteUrl('/images/meteor/meteor-img1.webp')] },
};

const examples = [
  {
    name: 'METEOR',
    detail: 'A hardware catalog that helps buyers explore high-performance computers and compare specifications.',
    image: '/images/meteor/meteor-img1.webp',
    href: '/projects/meteor',
  },
  {
    name: 'SouthSpice',
    detail: 'A restaurant demo where diners can browse the menu, build an order and review their cart.',
    image: '/images/southspice/southspice.png',
    href: '/projects/southspice',
  },
  {
    name: 'GymFluencer',
    detail: 'A fitness landing page that introduces the gym and gives prospective members a clear way to get started.',
    image: '/images/gymfluencer.png',
    href: 'https://github.com/nayananandofficial/gym-ai',
  },
];

const steps = [
  ['Discuss', 'Share your goals, budget and timeline. I’ll prepare a fixed quote with the scope, exclusions and delivery dates.'],
  ['Design & develop', 'Once you approve the quote and I confirm the agreed advance, I’ll design and build your project.'],
  ['Review & launch', 'You review a working preview. I’ll make the agreed changes, test the result and help you launch.'],
];

const questions = [
  ['How do regional prices work?', 'INR prices apply to clients in India. US dollar prices apply to international clients. Each region has its own starting prices, independent of exchange rates.'],
  ['What costs extra?', 'Domain registration, paid hosting and third-party subscriptions may cost extra. Your quote will list what’s included and any separate costs.'],
  ['Can I request changes?', 'Yes. We’ll agree on revisions before work starts. If the scope changes, I’ll confirm the updated cost and timing with you first.'],
  ['Is maintenance a subscription?', 'The starting price covers a specific improvement. We can agree on ongoing support separately if you need it.'],
  ['What happens on a discovery call?', 'In 15 minutes, we’ll talk through your goals, what you already have and which service fits. The call is free.'],
];

export default function ServicesPage() {
  const url = process.env.NEXT_PUBLIC_CAL_BOOKING_URL?.trim() || '';
  const booking = /^https:\/\/cal\.com\/[\w-]+\/[\w-]+\/?$/.test(url) ? url : undefined;
  return (
    <Enquiries booking={booking} enabled={deliveryEnabled}>
      <div className="page-wrap page-section space-y-16 md:space-y-20">
        <header className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="space-y-5">
            <p className="section-label">Services</p>
            <h1 className="text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.05] font-semibold tracking-[-0.045em] text-balance">
              Websites and apps <span className="text-[var(--accent)]">for your business.</span>
            </h1>
            <p className="section-copy max-w-lg">I build pages for new campaigns, websites for growing businesses and custom tools for teams. I also improve existing sites.</p>
            <Actions />
          </div>
          <aside className="rounded-3xl bg-[var(--tint)] p-6 sm:p-9">
            <p className="eyebrow">Landing page development</p>
            <p className="mt-3 text-[clamp(1.35rem,3vw,2.1rem)] font-semibold tracking-tight">From {startingPrice}*</p>
            <p className="mt-2">India (INR) / International (USD)</p>
            <p className="mt-5 border-t border-[var(--line-strong)] pt-4 text-sm leading-relaxed text-[var(--muted)]">{terms}</p>
          </aside>
        </header>

        <section aria-labelledby="compare">
          <h2 className="section-heading ruled-heading" id="compare">Compare services</h2>
          <p className="section-copy mt-3">Starting prices are set separately for India and international clients.</p>
          <table className={styles.table} aria-labelledby="compare">
            <thead><tr>
              <th scope="col">Service</th><th scope="col">Deliverables</th>
              <th scope="col">India (from)</th><th scope="col">International (from)</th>
              <th scope="col"><span className="sr-only">Contact</span></th>
            </tr></thead>
            <tbody>
              {services.map(item => (
                <tr key={item.id}>
                  <th scope="row">
                    <span className="block text-xl leading-tight font-semibold">{item.name}</span>
                    <span className="mt-2 block text-[var(--muted)]">{item.summary}</span>
                    <span className="mt-3 block text-sm font-medium text-[var(--accent)]">For {item.audience.toLowerCase()}</span>
                  </th>
                  <td><ul className="grid gap-1.5">
                    {item.items.map(text => <li key={text} className="flex gap-2">
                      <Check size={16} aria-hidden className="mt-1 shrink-0 text-[var(--accent)]" />{text}
                    </li>)}
                  </ul></td>
                  <td><span>India (from)</span>{item.india}</td>
                  <td><span>International (from)</span>{item.international}</td>
                  <td><Actions compact service={item.id} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{terms}</p>
        </section>

        <section id="examples" className="scroll-mt-28">
          <h2 className="section-heading ruled-heading">Selected work</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {examples.map(({ name, image, detail, href }) => (
              <article key={name} className="surface-card flex flex-col overflow-hidden">
                <Image src={image} width={800} height={450} alt={`${name} website preview`}
                  className="aspect-video w-full object-cover object-top" sizes="(min-width: 768px) 33vw, 90vw" />
                <div className="flex grow flex-col items-start gap-3 p-5">
                  <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
                  <p className="section-copy">{detail}</p>
                  <Link className="button-text mt-auto" href={href}>
                    {href.startsWith('/') ? 'View project' : 'View on GitHub'}
                    <span className="sr-only"> for {name}</span><ArrowUpRight size={16} aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-heading ruled-heading">How it works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map(([name, detail], index) => (
              <li key={name}>
                <h3 className="mb-3 flex items-center gap-3 text-xl font-semibold">
                  <span className="eyebrow" aria-hidden>0{index + 1}</span>{name}
                </h3>
                <p className="section-copy">{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="section-heading ruled-heading">Frequently asked questions</h2>
          <div className="mt-6">
            {questions.map(([question, answer]) => (
              <details className="border-b border-[var(--line)] py-5" key={question}>
                <summary className="cursor-pointer text-lg font-medium">{question}</summary>
                <p className="section-copy mt-3 max-w-3xl">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[var(--tint)] px-6 py-10 sm:p-12">
          <h2 className="section-heading">Tell me about your project.</h2>
          <p className="section-copy mt-3 mb-5">Request a quote or discuss your goals on a free 15-minute discovery call.</p>
          <Actions />
          <a className="button-text mt-3 break-all" href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
        </section>
      </div>
    </Enquiries>
  );
}
