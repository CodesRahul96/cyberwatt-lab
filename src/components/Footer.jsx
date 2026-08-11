'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link className="brand" href="/">
              <div className="brand-logo-wrapper">
                <img src="/assets/logo-cyberwatt.png" alt="Cyberwatt Logo" width="36" height="36" />
              </div>
              <div className="brand-text-wrapper">
                <span className="brand-title">Cyberwatt</span>
                <span className="brand-badge">Interactive Physics</span>
              </div>
            </Link>
            <p className="footer-description">
              A modern, interactive platform for learning electrical engineering fundamentals, circuit dynamics, power calculations, and home electrical safety through real-time physics simulations.
            </p>
            <div className="footer-credit-badge">
              <span>Architected & Developed by</span>
              <a href="https://github.com/CodesRahul96" target="_blank" rel="noopener noreferrer" className="developer-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                CodesRahul96
              </a>
            </div>
          </div>

          <div className="footer-navigation-col">
            <div className="footer-link-group">
              <h4>Learning Path</h4>
              <Link href="/pages/electricity-basics">01. Electrical Basics</Link>
              <Link href="/pages/ohm-law">02. Ohm's Law</Link>
              <Link href="/pages/series-parallel">03. Series & Parallel</Link>
              <Link href="/pages/power-energy">04. Power & Energy</Link>
              <Link href="/pages/home-electricity">05. Home Electricity</Link>
              <Link href="/pages/safety-multimeter">06. Safety & Multimeter</Link>
            </div>

            <div className="footer-link-group">
              <h4>Resources & Info</h4>
              <Link href="/pages/about">
                About & Methodology
              </Link>
              <a href="https://github.com/CodesRahul96" target="_blank" rel="noopener noreferrer">
                GitHub Repository ↗
              </a>
              <a href="https://openstax.org/details/books/university-physics-volume-2" target="_blank" rel="noopener noreferrer">
                Physics Reference Book ↗
              </a>
              <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">
                Sitemap XML
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© {new Date().getFullYear()} CyberWatt Solutions. Open educational software.</span>
          <span className="footer-tech-stack">Built with Next.js 16 • React 19 • App Router</span>
        </div>
      </div>
    </footer>
  );
}
