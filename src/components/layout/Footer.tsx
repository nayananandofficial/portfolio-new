import Brand from './Brand';
import NavLinks from './NavLinks';

export default function Footer() {
  return (
    <footer className="page-wrap site-footer">
      <Brand />
      <nav className="footer-links" aria-label="Footer navigation">
        <NavLinks />
      </nav>
    </footer>
  );
}
