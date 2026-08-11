import Link from 'next/link';

export const metadata = {
  title: 'About & Physics Methodology | Cyberwatt',
  description: 'Learn about the physics assumptions, numerical simulation engine, and developer credits behind Cyberwatt.',
};

export default function AboutPage() {
  return (
    <main id="main-content" className="page-shell">
      <section className="lesson-hero">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>About</span>
        </nav>
        <p className="eyebrow">Platform Overview</p>
        <h1>About <span>Cyberwatt</span></h1>
        <p className="lesson-summary">Cyberwatt is an interactive physics simulation platform built to make basic electricity concepts intuitive through experimentation.</p>
      </section>

      <div className="lesson-layout">
        <section className="card" aria-labelledby="dev-title">
          <h2 id="dev-title">Developer & Architecture</h2>
          <p>
            Architected and developed by <strong><a href="https://github.com/CodesRahul96" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--cyan)' }}>CodesRahul96</a></strong>.
          </p>
          <p className="muted">
            Built using <strong>Next.js 16 App Router</strong>, React 19, and Vanilla CSS with custom glassmorphism design tokens.
          </p>
          <div className="mt-14">
            <a href="https://github.com/CodesRahul96" target="_blank" rel="noopener noreferrer" className="button secondary small">
              Visit GitHub Profile ↗
            </a>
          </div>
        </section>

        <section className="card" aria-labelledby="method-title">
          <h2 id="method-title">Physics & Simulation Methodology</h2>
          <ul className="outcomes">
            <li><strong>Ideal Circuit Approximations:</strong> Source voltages and wire conductors are modeled with zero internal resistance unless explicitly stated.</li>
            <li><strong>Ohmic Linearity:</strong> Resistors follow ideal linear Ohm's Law (V = I × R) under constant ambient temperature.</li>
            <li><strong>AC Power Factor:</strong> Home appliance load models integrate real active power (W) and reactive power factor (PF) to compute total apparent power (VA).</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
