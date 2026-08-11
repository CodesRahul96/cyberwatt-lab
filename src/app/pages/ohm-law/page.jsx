import Link from 'next/link';
import OhmSim from '@/components/simulators/OhmSim';
import Quiz from '@/components/Quiz';

const questions = [
  {
    question: "According to Ohm's Law (V = I * R), if resistance stays constant while voltage doubles, what happens to current?",
    options: ['Doubles', 'Halves', 'Stays unchanged', 'Quadruples'],
    answer: 0,
    explanation: 'Current is directly proportional to voltage when resistance is held constant (I = V / R).',
  },
  {
    question: 'On an I–V curve (current on Y-axis, voltage on X-axis) for an ohmic resistor, what does the slope represent?',
    options: ['Conductance (1 / R)', 'Resistance (R)', 'Power (P)', 'Total Charge (Q)'],
    answer: 0,
    explanation: 'Since I = (1 / R) * V, the slope delta I / delta V equals conductance 1 / R. Steeper slope means lower resistance.',
  },
  {
    question: 'A load has a resistance of 10 Ω and is connected to a 20 V supply. What is the current flowing through it?',
    options: ['2 A', '200 A', '0.5 A', '10 A'],
    answer: 0,
    explanation: 'I = V / R = 20 V / 10 Ω = 2 A.',
  },
];

export const metadata = { title: "Ohm's Law | Cyberwatt" };

export default function OhmLawPage() {
  return (
    <main id="main-content" className="page-shell">
      <section className="lesson-hero">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Module 02</span>
        </nav>
        <p className="eyebrow">Calculations • Module 02</p>
        <h1>Ohm's <span>Law</span></h1>
        <p className="lesson-summary">Discover how voltage, current, and resistance interact linearly in ohmic conductors and read real-time I–V slope graphs.</p>
        <div className="lesson-meta">
          <span className="pill">Beginner</span><span className="pill">±20 mins</span><span className="pill">Module 01 recommended</span>
        </div>
      </section>

      <div className="lesson-layout">
        <section className="card" aria-labelledby="sim-title">
          <h2 id="sim-title">Interactive Experiment: I–V Relationship & Calculator</h2>
          <OhmSim />
        </section>

        <section className="card" aria-labelledby="formula-title">
          <h2 id="formula-title">Ohm's Law Triangles & Formulations</h2>
          <span className="formula">V = I × R  |  I = V / R  |  R = V / I</span>
          <p>Ohm's Law describes linear conductors at constant temperature. Non-ohmic devices (like diodes or filament bulbs) alter resistance as temperature changes.</p>
        </section>

        <section className="card" aria-labelledby="quiz-title">
          <h2 id="quiz-title">Knowledge Check</h2>
          <Quiz questions={questions} moduleId="ohm" />
        </section>

        <nav className="lesson-navigation" aria-label="Module navigation">
          <Link href="/pages/electricity-basics"><span><small>Previous</small>Basics</span><span aria-hidden="true">←</span></Link>
          <Link href="/pages/series-parallel"><span><small>Next</small>Series–Parallel</span><span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </main>
  );
}
