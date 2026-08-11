import Link from 'next/link';

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero page-shell">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Interactive Electricity Education</p>
            <h1>Understand electricity through <span>simulations</span>, not memorizing formulas.</h1>
            <p className="hero-copy">
              Explore voltage, current, circuits, power, energy, and home electrical safety through a structured interactive path designed and developed by <strong><a href="https://github.com/CodesRahul96" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--cyan)' }}>CodesRahul96</a></strong>.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/pages/electricity-basics">Start Learning Basics</Link>
              <a className="button secondary" href="#modules">Explore All 6 Modules</a>
              <a className="button secondary" href="https://github.com/CodesRahul96" target="_blank" rel="noopener noreferrer">
                Developer GitHub ↗
              </a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <img src="/assets/logo-cyberwatt.png" alt="Cyberwatt Logo Visual" />
          </div>
        </div>
      </section>

      <section className="section page-shell" id="modules" aria-labelledby="modules-title">
        <div className="section-heading">
          <p className="eyebrow">Learning Path</p>
          <h2 id="modules-title">Six Interactive Modules</h2>
          <p>Start from basic circuit physics, master mathematical relationships, and apply them to home electrical systems. Complete quizzes to track progress.</p>
        </div>

        <div className="module-grid">
          <Link className="module-card" data-module-card="basics" href="/pages/electricity-basics">
            <span className="module-number">01</span>
            <h3>Electrical Basics</h3>
            <p>Charges, voltage, current, resistance, power sources, loads, and closed-loop circuit fundamentals.</p>
            <div className="module-meta">
              <span className="pill">Beginner</span>
              <span className="pill">15 mins</span>
              <span className="pill completion-badge">✓ Completed</span>
            </div>
          </Link>

          <Link className="module-card" data-module-card="ohm" href="/pages/ohm-law">
            <span className="module-number">02</span>
            <h3>Ohm's Law</h3>
            <p>Explore the relationship between voltage, current, and resistance with real-time I–V curve plotting.</p>
            <div className="module-meta">
              <span className="pill">Beginner</span>
              <span className="pill">20 mins</span>
              <span className="pill completion-badge">✓ Completed</span>
            </div>
          </Link>

          <Link className="module-card" data-module-card="series-parallel" href="/pages/series-parallel">
            <span className="module-number">03</span>
            <h3>Series & Parallel Circuits</h3>
            <p>Compare equivalent resistance, voltage division, and current distribution across circuit topologies.</p>
            <div className="module-meta">
              <span className="pill">Intermediate</span>
              <span className="pill">25 mins</span>
              <span className="pill completion-badge">✓ Completed</span>
            </div>
          </Link>

          <Link className="module-card" data-module-card="power-energy" href="/pages/power-energy">
            <span className="module-number">04</span>
            <h3>Power & Energy</h3>
            <p>Differentiate Watts and kWh, and project daily, monthly consumption and electrical bill estimates.</p>
            <div className="module-meta">
              <span className="pill">Intermediate</span>
              <span className="pill">20 mins</span>
              <span className="pill completion-badge">✓ Completed</span>
            </div>
          </Link>

          <Link className="module-card" data-module-card="home" href="/pages/home-electricity">
            <span className="module-number">05</span>
            <h3>Home Electricity Simulator</h3>
            <p>Configure household appliances, run-times, power factor, breaker capacity (VA), and trip scenarios.</p>
            <div className="module-meta">
              <span className="pill">Applied</span>
              <span className="pill">30 mins</span>
              <span className="pill completion-badge">✓ Completed</span>
            </div>
          </Link>

          <Link className="module-card" data-module-card="safety" href="/pages/safety-multimeter">
            <span className="module-number">06</span>
            <h3>Safety & Multimeter Practice</h3>
            <p>Master protection principles, breaker ratings, and safe digital multimeter range selections.</p>
            <div className="module-meta">
              <span className="pill">Practical</span>
              <span className="pill">25 mins</span>
              <span className="pill completion-badge">✓ Completed</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="section page-shell" aria-labelledby="method-title">
        <div className="section-heading">
          <p className="eyebrow">The Cyberwatt Method</p>
          <h2 id="method-title">Every Result Has Physical Meaning</h2>
        </div>
        <div className="value-props">
          <article className="concept-card">
            <h3>Concepts & Assumptions</h3>
            <p>Formulas are never shown in isolation. Every simulation explicitly states constant variables and model limits.</p>
          </article>
          <article className="concept-card">
            <h3>Interactive Experimentation</h3>
            <p>Sliders and numeric inputs sync instantly so quick exploration produces exact precision numbers.</p>
          </article>
          <article className="concept-card">
            <h3>Knowledge Check</h3>
            <p>Randomized options with clear physical explanations for every answer, not just right or wrong indicators.</p>
          </article>
        </div>
      </section>

      <section className="section page-shell" aria-labelledby="safety-note-title">
        <div className="card">
          <h2 id="safety-note-title">Simulations Do Not Grant Permission to Work on Live Mains</h2>
          <p className="muted">Cyberwatt provides educational concepts. Electrical work must comply with safety standards and be performed by qualified professionals. Never use this app as a field replacement.</p>
          <Link className="button secondary small" href="/pages/safety-multimeter">Learn Electrical Safety</Link>
        </div>
      </section>
    </main>
  );
}
