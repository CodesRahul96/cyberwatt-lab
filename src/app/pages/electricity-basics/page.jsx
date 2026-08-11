import Link from 'next/link';
import BasicsSim from '@/components/simulators/BasicsSim';
import Quiz from '@/components/Quiz';

const questions = [
  {
    question: 'What provides the driving force that pushes electric charges through a circuit?',
    options: ['Voltage', 'Resistance', 'Load', 'Switch'],
    answer: 0,
    explanation: 'Voltage (potential difference) creates the electric field that forces charge to flow.',
  },
  {
    question: 'Why does current stop flowing when a switch is opened?',
    options: ['Voltage drops to zero', 'The conductive loop is broken', 'Resistance drops to zero', 'The power supply burns out'],
    answer: 1,
    explanation: 'Electric current requires a continuous closed loop to maintain continuous charge transfer.',
  },
  {
    question: 'If 12 C of charge passes a wire cross-section in 3 seconds, what is the electric current?',
    options: ['4 A', '36 A', '0.25 A', '9 A'],
    answer: 0,
    explanation: 'Current I = Q / t = 12 C / 3 s = 4 A.',
  },
];

export const metadata = { title: 'Electrical Basics | Cyberwatt' };

export default function ElectricityBasicsPage() {
  return (
    <main id="main-content" className="page-shell">
      <section className="lesson-hero">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Module 01</span>
        </nav>
        <p className="eyebrow">Foundations • Module 01</p>
        <h1>Electrical <span>Basics</span></h1>
        <p className="lesson-summary">Before applying equations, understand what pushes electric charge, what opposes it, and why current requires a closed loop.</p>
        <div className="lesson-meta">
          <span className="pill">Beginner</span><span className="pill">±15 mins</span><span className="pill">No prerequisites</span>
        </div>
      </section>

      <div className="lesson-layout">
        <section className="card" aria-labelledby="outcome-title">
          <h2 id="outcome-title">Learning Objectives</h2>
          <ul className="outcomes">
            <li>Distinguish voltage, current, and resistance clearly.</li>
            <li>Explain the roles of sources, conductors, switches, and electrical loads.</li>
            <li>Determine whether electric current will flow through a given circuit configuration.</li>
          </ul>
        </section>

        <section className="card" aria-labelledby="concept-title">
          <h2 id="concept-title">Four Core Electrical Concepts</h2>
          <div className="concept-grid">
            <article className="concept-card">
              <h3>Voltage (V)</h3>
              <p>Electric potential difference between two points. Voltage provides the push, but does not guarantee current flows without a closed loop.</p>
            </article>
            <article className="concept-card">
              <h3>Current (I)</h3>
              <p>The rate of electric charge flow past a point. One Ampere represents one Coulomb of charge moving per second.</p>
            </article>
            <article className="concept-card">
              <h3>Resistance (R)</h3>
              <p>The measure of opposition to electric current flow. Influenced by material, cross-sectional area, length, and temperature.</p>
            </article>
            <article className="concept-card">
              <h3>Power (P)</h3>
              <p>The rate at which electrical energy is transferred or converted into light, heat, or mechanical work.</p>
            </article>
          </div>
          <div className="callout">
            <strong>Water analogy is only a helper tool.</strong> Voltage is like pressure and current like flow rate, but electrons and electromagnetic fields operate uniquely in conductors.
          </div>
        </section>

        <section className="card" aria-labelledby="sim-title">
          <h2 id="sim-title">Interactive Experiment: Circuit Switch & Voltage</h2>
          <p className="muted">Load modeled as a fixed 6 Ω resistor. When the switch is open, no continuous loop exists so current drops to zero.</p>
          <BasicsSim />
        </section>

        <section className="card" aria-labelledby="charge-title">
          <h2 id="charge-title">Current is the Rate of Charge Flow</h2>
          <span className="formula">I = Q / t</span>
          <dl className="formula-variables">
            <div><dt>I</dt><dd>Electric current in Amperes (A).</dd></div>
            <div><dt>Q</dt><dd>Transferred electric charge in Coulombs (C).</dd></div>
            <div><dt>t</dt><dd>Elapsed time in Seconds (s).</dd></div>
          </dl>
          <p>If 10 Coulombs of charge pass through a conductor in 2 seconds, the current is 5 A. Conventional current flows from high to low potential (+ to -).</p>
          <div className="callout warning">
            <strong>Misconception:</strong> Power supplies do not push a "fixed current". The current is determined by source voltage divided by total circuit resistance.
          </div>
        </section>

        <section className="card" aria-labelledby="quiz-title">
          <h2 id="quiz-title">Knowledge Check</h2>
          <Quiz questions={questions} moduleId="basics" />
        </section>

        <section className="card" aria-labelledby="source-title">
          <h2 id="source-title">Reference Sources</h2>
          <ul className="source-list">
            <li><a href="https://openstax.org/details/books/university-physics-volume-2" target="_blank" rel="noopener noreferrer">OpenStax University Physics Volume 2</a> — Charges, potential, and current.</li>
          </ul>
        </section>

        <nav className="lesson-navigation" aria-label="Module navigation">
          <Link href="/"><span><small>Previous</small>Home</span><span aria-hidden="true">←</span></Link>
          <Link href="/pages/ohm-law"><span><small>Next</small>Ohm's Law</span><span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </main>
  );
}
