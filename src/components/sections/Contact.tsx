import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SOCIAL_LINKS } from '@/lib/constants';
import EmailLink from './EmailLink';

const socialLinks = [
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, Icon: FaLinkedin },
  { label: 'GitHub', href: SOCIAL_LINKS.github, Icon: FaGithub },
  { label: 'X', href: SOCIAL_LINKS.x, Icon: FaXTwitter },
  { label: 'Instagram', href: SOCIAL_LINKS.instagram, Icon: FaInstagram },
];

export default function Contact() {
  return (
    <section id="contact" className="page-wrap contact" aria-labelledby="contact-heading">
      <div>
        <h2 id="contact-heading" className="section-heading">Get in touch</h2>
        <p className="section-copy">I’m open to freelance work and product collaborations.</p>
        <EmailLink />
      </div>
      <div className="social-links">
        {socialLinks.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            className="icon-button" aria-label={label} title={label}>
            <Icon size={20} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
