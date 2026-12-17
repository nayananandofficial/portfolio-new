import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';

export default function NavLinks({ onClick }: { onClick?: () => void }) {
  return NAV_LINKS.map(({ name, href, external }) => {
    if (external) {
      return (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
          {name} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      );
    }

    // Native fragment links also scroll when the URL already has the same hash.
    return href.startsWith('/#') ? (
      <a key={href} href={href} onClick={onClick}>{name}</a>
    ) : (
      <Link key={href} href={href} onClick={onClick}>{name}</Link>
    );
  });
}
