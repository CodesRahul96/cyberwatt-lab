import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found | Cyberwatt',
  description: 'The requested electricity module or page could not be found.',
};

export default function NotFound() {
  return (
    <main id="main-content" className="page-shell">
      <section className="hero" style={{ minHeight: '65vh', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', marginInline: 'auto' }}>
          <p className="eyebrow" style={{ marginInline: 'auto' }}>Error 404 • Open Circuit</p>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', margin: '16px 0' }}>
            Page <span>Not Found</span>
          </h1>
          <p className="hero-copy" style={{ marginInline: 'auto' }}>
            The pathway you were looking for doesn't exist or has been disconnected. Return to the home dashboard or explore learning modules below.
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '28px' }}>
            <Link className="button" href="/">
              Return to Home Dashboard ⚡
            </Link>
            <Link className="button secondary" href="/#modules">
              Browse All Modules
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
