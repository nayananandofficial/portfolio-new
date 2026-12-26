import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS_BY_ROUTE as PROJECTS } from '@/lib/constants';
import type { Metadata } from 'next';
import { siteUrl } from '@/lib/site';

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | Portfolio`,
    alternates: { canonical: `/projects/${project.slug}` },
    description: project.description,
    openGraph: {
      url: siteUrl(`/projects/${project.slug}`),
      title: project.title,
      description: project.description,
      images: [siteUrl(project.image)],
      videos: project.video?.url
        ? {
            url: siteUrl(project.video.url),
            type: 'video/mp4',
          }
        : undefined,
      type: 'article',
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const overviewLines = project.longDescription
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    image: siteUrl(project.image),
    video: project.video?.url ? siteUrl(project.video.url) : undefined,
    author: {
      '@type': 'Person',
      name: 'Nayan B Anand',
    },
    url: siteUrl(`/projects/${project.slug}`),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="page-wrap page-section space-y-9 md:space-y-12">
        <header className="space-y-5">
          <Link href="/#projects" className="button-text">
            <ArrowLeft size={17} aria-hidden="true" /> Back to projects
          </Link>
          <p className="section-label">{project.category}</p>
          <h1 className="section-heading max-w-4xl">{project.title}</h1>
          <p className="section-copy max-w-3xl">{project.description}</p>
          <div className="flex flex-wrap gap-3 empty:hidden">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
                Live demo <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button-secondary">
                <Github size={17} aria-hidden="true" /> View code
              </a>
            )}
          </div>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-12">
          <div className="surface-card overflow-hidden p-2 md:p-3">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-[var(--background)]">
              {project.video?.url ? (
                <video
                  src={project.video.url}
                  poster={project.video.poster || project.image}
                  controls
                  muted
                  playsInline
                  preload="none"
                  aria-label={`${project.title} demo`}
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  priority
                  sizes="(min-width: 1240px) 630px, (min-width: 1024px) 52vw, 90vw"
                  className="object-contain"
                />
              )}
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="subheading">Overview</h2>
            <div className="section-copy space-y-3">
              {overviewLines.map((line) => <p key={line}>{line}</p>)}
            </div>
            <h3 className="eyebrow mt-6">Tools</h3>
            <ul className="tech-list">
              {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
          </div>
        </div>

        <div className="grid gap-8 border-t border-[var(--line)] pt-9 md:grid-cols-2 md:gap-12">
          {[
            { title: 'Key features', items: project.features },
            { title: 'Engineering decisions', items: project.enggdecs },
          ].map(({ title, items }) => items.length > 0 && (
            <section key={title}>
              <h2 className="subheading">{title}</h2>
              <ul className="section-copy mt-5 list-disc space-y-3 pl-5 marker:text-[color:var(--accent)]">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>

        {project.images.length > 0 && (
          <section>
            <h2 className="ruled-heading subheading mb-6">Gallery</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {project.images.map((image, index) => (
                <div key={image} className="surface-card relative aspect-video overflow-hidden">
                  <Image
                    src={image}
                    alt={`${project.title} gallery image ${index + 1}`}
                    fill
                    sizes="(min-width: 1240px) 550px, (min-width: 768px) 44vw, 90vw"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
