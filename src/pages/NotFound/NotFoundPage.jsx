import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found | DEVdi');

  return (
    <div className="devdi-mesh-bg flex min-h-[75vh] items-center justify-center px-4 pt-28 pb-20">
      <div className="devdi-glass max-w-lg rounded-3xl p-8 text-center sm:p-12">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
          404 — ROUTE NOT FOUND
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[var(--text-primary)]">
          Lost in Space.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          The page you are looking for does not exist or has been moved. Let&apos;s bring you back
          to the studio homepage.
        </p>
        <Link
          to="/"
          className="devdi-gradient-bg mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
