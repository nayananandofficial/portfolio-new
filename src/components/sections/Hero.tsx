import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { RESUME_URL } from '@/lib/constants';

export default function Hero() {
  return (
    <section id="home" className="page-wrap hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="section-label">Software developer</p>
        <h1 id="hero-title">Nayan B Anand<span>.</span></h1>
        <p className="hero-intro">
          I build full-stack web apps and AI tools with React, Next.js, and TypeScript.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="button-primary">
            View my work <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a href={RESUME_URL} className="button-secondary" target="_blank" rel="noopener noreferrer">
            View résumé <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="hero-portrait">
        <Image
          src="/profile(2).png"
          alt="Nayan B Anand at his desk"
          fill
          priority
          sizes="(min-width: 1160px) 350px, (min-width: 768px) 30vw, 128px"
        />
        <svg className="portrait-accent" aria-hidden="true" viewBox="0 0 80 76" fill="none">
          <path d="M9 38Q15 21 25 6M26 48Q44 30 61 24M34 65Q52 60 72 62"
            stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
