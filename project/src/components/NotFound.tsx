import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center grid-pattern" style={{ background: 'var(--bg)' }}>
      <p className="text-7xl md:text-9xl font-bold text-grad">404</p>
      <h1 className="text-xl md:text-2xl font-semibold" style={{ color: 'var(--text)' }}>This page wandered off the grid.</h1>
      <p className="max-w-sm text-sm" style={{ color: 'var(--text-2)' }}>
        The page you're looking for doesn't exist. Let's get you back to the portfolio.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-xl bg-grad px-6 py-3 text-sm font-medium text-white shadow-lg shadow-blue-500/25"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>
    </div>
  );
}
