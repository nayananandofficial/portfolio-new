import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="page-wrap flex min-h-[70vh] items-center justify-center py-16">
      <div className="surface-card max-w-2xl p-8 text-center md:p-12">
        <p className="eyebrow">404</p>
        <h1 className="section-heading mt-4">
          Page not found
        </h1>
        <p className="section-copy mt-4">
          The page you&apos;re looking for doesn&apos;t exist, or the route has moved.
        </p>
        <Link href="/" className="button-primary mt-8">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
