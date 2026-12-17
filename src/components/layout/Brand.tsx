import Link from 'next/link';

export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" aria-label="Nay4n home" onClick={onClick}>
      <svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" fill="none">
        <path
          d="M16 2v28M2 16h28M6.1 6.1l19.8 19.8M6.1 25.9 25.9 6.1"
          stroke="currentColor"
          strokeWidth="4.8"
        />
      </svg>
      Nay4n
    </Link>
  );
}
