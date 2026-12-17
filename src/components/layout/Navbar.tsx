'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, MoonStar, SunMedium, X } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';
import Brand from './Brand';
import NavLinks from './NavLinks';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const { mounted, theme, toggleTheme } = useTheme();
  const dark = mounted && theme === 'dark';

  useEffect(() => {
    if (!isOpen) return;

    function dismiss(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    const desktop = window.matchMedia('(min-width: 48rem)');
    const close = () => setIsOpen(false);
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [isOpen]);

  return (
    <header className="site-header">
      <nav
        className="page-wrap nav-bar"
        aria-label="Main navigation"
        ref={nav}
        onKeyDown={(event) => {
          if (isOpen && event.key === 'Escape') {
            setIsOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Brand onClick={() => setIsOpen(false)} />
        <button
          className="icon-button theme-button"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={toggleTheme}
        >
          {dark ? <SunMedium size={20} /> : <MoonStar size={18} />}
        </button>
        <button
          ref={toggle}
          className="icon-button menu-button"
          aria-controls="navigation-links"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div id="navigation-links" className={isOpen ? 'nav-links is-open' : 'nav-links'}>
          <NavLinks onClick={() => setIsOpen(false)} />
        </div>
      </nav>
    </header>
  );
}
