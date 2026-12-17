import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Globe, Mail, Search, Smartphone } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/constants';

const title = 'Landing page development from ₹5,000';
const description = 'Get a responsive landing page for your business, including a contact form, basic SEO and deployment. See examples and discuss your project with Nayan B Anand.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', images: ['/images/meteor/meteor-img1.webp'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/meteor/meteor-img1.webp'] },
};

const enquiry = new URLSearchParams({
  subject: 'Landing page enquiry',
  body: 'Hi Nayan,\n\nI’d like to discuss a landing page.\n\nMy business: \nWhat I want visitors to do: \nPreferred launch date: \n\nThanks,\n',
}).toString().replaceAll('+', '%20');
const email = `mailto:${CONTACT_EMAIL}?${enquiry}`;

const included = [
  { icon: Smartphone, name: 'Responsive design', detail: 'A layout that fits phones, tablets and desktops.' },
  { icon: Mail, name: 'Contact form', detail: 'Visitor enquiries delivered to your inbox.' },
  { icon: Search, name: 'Basic SEO', detail: 'A page title, search description and clear headings.' },
  { icon: Globe, name: 'Deployment', detail: 'I publish the page and test it at its live address.' },
];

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
  ['Discuss', 'Tell me who you want to reach and what you want visitors to do. We’ll agree on the scope, price and timeline.'],
  ['Design & develop', 'I build the page around your brand, write the code and connect the enquiry form.'],
  ['Review & launch', 'You review a working preview. I make the agreed changes, test the form and publish the page.'],
];

export default function ServicesPage() {
  return (
    <div className="page-wrap page-section space-y-16 md:space-y-24">
      <header className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="space-y-6">
          <p className="section-label">Services</p>
          <h1 className="text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">
            Landing pages for <span className="text-[var(--accent)]">your business.</span>
          </h1>
          <p className="section-copy max-w-lg">
            I design and build a professional, responsive page that explains what you offer and makes it easy for customers to get in touch.
          </p>
          <p className="text-xl">Starting at <strong className="text-3xl font-semibold">₹5,000</strong></p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a className="button-primary" href={email}>Discuss your project <ArrowUpRight size={18} aria-hidden /></a>
            <a className="button-text" href="#examples">View my work <ArrowDown size={16} aria-hidden /></a>
          </div>
        </div>
        <section className="surface-card p-6 sm:p-8">
          <h2 className="subheading">What’s included</h2>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {included.map(({ icon: Icon, name, detail }) => (
              <li key={name} className="flex items-start gap-4">
                <span className="rounded-xl bg-[var(--tint)] p-3 text-[var(--accent)]"><Icon size={21} aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <p className="text-[var(--muted)]">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </header>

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

      <section className="rounded-3xl bg-[var(--tint)] px-5 py-10 text-center sm:p-14">
        <h2 className="section-heading">Let’s build your website.</h2>
        <p className="section-copy mx-auto my-5 max-w-xl">
          Landing pages start at ₹5,000. I’ll confirm the full quote before work begins.
          Domain registration, paid hosting and extra features may cost more.
        </p>
        <a href={email} className="button-primary">Contact me to discuss your project <ArrowUpRight className="shrink-0" size={18} aria-hidden /></a>
        <p className="mt-4 text-sm break-all text-[var(--muted)]">{CONTACT_EMAIL}</p>
      </section>
    </div>
  );
}
