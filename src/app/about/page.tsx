import Image from 'next/image';
import { siteUrl } from '@/lib/site';

export const metadata = {
  title: 'About',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Nayan B Anand',
    url: siteUrl('/about'),
    images: [siteUrl('/profile(2).png')],
  },
};

const strengths = [
  {
    title: 'What I Build',
    body:
      'Complete web applications, from the user-facing interface to the database and deployment layer behind it.',
  },
  {
    title: 'How I Solve Problems',
    body:
      'I start with product goals, simplify the architecture around them, and keep complexity only when it earns its place.',
  },
  {
    title: 'What I Deliver',
    body:
      'Working, deployed applications with maintainable structure, thoughtful UI, and real-world utility.',
  },
];

const story = [
  "I'm self-taught, which means everything I know came from building real products, breaking them, and learning what makes them hold up.",
  'I care about how software feels as much as how it functions, which is why I gravitate toward building complete products instead of isolated features.',
  'Right now I am focused on thoughtful tools and interfaces that solve genuine problems and still look sharp while doing it.',
];

const experienceItems = [
  'Built full-stack applications including admin dashboards, ordering systems, and AI interfaces.',
  'Designed API layers, async request handling, reusable data models, and validation-minded backend workflows.',
  'Deployed systems using PostgreSQL, Supabase, and modern frontend stacks with production-ready structure.',
];

const architectureSnippet = `Frontend (React / Next.js)
↓
API Layer (Node.js / Express)
↓
Database (PostgreSQL / Supabase)
↓
Deployment (Vercel / Render)`;

export default function AboutPage() {
  return (
    <section className="page-wrap page-section space-y-12 md:space-y-16">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="space-y-5">
          <p className="section-label">About me</p>
          <h1 className="section-heading">From interface to database</h1>
          <div className="space-y-4">
            {story.map((paragraph) => (
              <p key={paragraph} className="section-copy">{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 border-l-2 border-[var(--accent)] pl-5">
            <p className="eyebrow">Currently building</p>
            <h2 className="mt-2 text-xl font-semibold">SocialFlow</h2>
            <p className="mt-1 leading-7 text-[color:var(--muted)]">
              A cross-platform scheduling tool for creators who need cleaner
              workflows and less friction between planning and publishing.
            </p>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl">
          <Image
            src="/profile(2).png"
            alt="Portrait of Nayan B Anand"
            fill
            priority
            sizes="(min-width: 1100px) 384px, (min-width: 768px) 34vw, (min-width: 430px) 384px, 90vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="grid items-start gap-8 border-t border-[var(--line)] pt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
        <div className="space-y-5">
          <p className="section-label">Experience</p>
          <h2 className="subheading">Full-stack developer</h2>
          <h3 className="eyebrow">Personal projects</h3>
          <ul className="section-copy list-disc space-y-3 pl-5 marker:text-[color:var(--accent)]">
            {experienceItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="surface-card space-y-5 p-6 md:p-8">
          <h2 className="section-label">Architecture</h2>
          <p className="section-copy">
            I like systems that stay readable as they grow. This is the mental
            model I usually optimize around.
          </p>
          <pre className="whitespace-pre-wrap text-sm leading-7 text-[color:var(--accent)]">
            {architectureSnippet}
          </pre>
        </div>
      </div>

      <div className="grid gap-6 border-t border-[var(--line)] pt-10 md:grid-cols-3 md:gap-9">
        {strengths.map((item) => (
          <article key={item.title}>
            <h2 className="text-xl font-semibold tracking-tight">{item.title}</h2>
            <p className="section-copy mt-2">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
