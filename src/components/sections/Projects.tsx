import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '@/lib/constants';

export default function Projects() {
  return (
    <section id="projects" className="page-wrap projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="section-heading ruled-heading">Selected projects</h2>
      <div className="project-list">
        {PROJECTS.map((project) => {
          const href = `/projects/${project.slug}`;
          const [name, subtitle] = project.title.split(/ \| | - /);
          return (
            <article key={project.id} className="project-card surface-card">
              <Link href={href} className="project-preview" data-project={project.slug}>
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  width={800}
                  height={450}
                  sizes="(min-width: 1200px) 420px, (min-width: 768px) 36vw, 82vw"
                />
              </Link>
              <div className="project-copy">
                <p className="eyebrow">{subtitle || project.category}</p>
                <h3><Link href={href}>{name}</Link></h3>
                <p className="section-copy">{project.description}</p>
                <ul className="tech-list" aria-label="Technologies">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="project-actions">
                  <Link href={href} className="button-text" aria-label={`View details for ${name}`}>
                    View details <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                      aria-label={`Live demo of ${name}`}>
                      Live demo <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                      aria-label={`Source code for ${name}`}>
                      <Github size={16} aria-hidden="true" /> Source
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
