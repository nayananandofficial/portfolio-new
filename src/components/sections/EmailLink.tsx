import { ArrowUpRight } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/constants';

export default function EmailLink() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email-link">
      <span>{CONTACT_EMAIL}</span>
      <ArrowUpRight size={22} aria-hidden="true" />
    </a>
  );
}
