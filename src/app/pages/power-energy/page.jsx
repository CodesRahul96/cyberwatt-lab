import Link from 'next/link';
import PowerEnergySim from '@/components/simulators/PowerEnergySim';
import Quiz from '@/components/Quiz';

const questions = [
  {
    question: 'What is the difference between electrical Power (Watts) and Energy (kWh)?',
    options: ['Power is rate of energy conversion; Energy is total consumed over time', 'Energy is measured in Volts; Power in Amperes', 'Power depends on resistance; Energy depends on capacitance', 'They are identical units'],
    answer: 0,
    explanation: 'Power P = E / t. Energy E = Power * Time (e.g. 1 kW used for 1 hour = 1 kWh).',
  },
  {
    question: 'If a 100 W TV operates for 10 hours daily, how much energy does it consume in a day?',
    options: ['1.0 kWh', '1000 kWh', '10 kWh', '0.1 kWh'],
    answer: 0,
    explanation: 'Energy E = 100 W * 10 h = 1000 Wh = 1.0 kWh.',
  },
  {
    question: 'Which formula calculates power in terms of current I and resistance R?',
    options: ['P = I^2 * R', 'P = I / R', 'P = V^2 * R', 'P = I * R^2'],
    answer: 0,
    explanation: 'Combining V = I * R into P = V * I yields P = I^2 * R.',
  },
];

export const metadata = { title: 'Power & Energy | Cyberwatt' };

export default function PowerEnergyPage() {
  return (
    <main id="main-content" className="page-shell">
      <section className="lesson-hero">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Module 04</span>
        </nav>
        <p className="eyebrow">Consumption • Module 04</p>
        <h1>Power & <span>Energy</span></h1>
        <p className="lesson-summary">Differentiate power rate (Watts) from cumulative energy (kWh) and project household utility costs.</p>
        <div className="lesson-meta">
          <span className="pill">Intermediate</span><span className="pill">±20 mins</span>
        </div>
      </section>

      <div className="lesson-layout">
        <section className="card" aria-labelledby="sim-title">
          <h2 id="sim-title">Interactive Energy & Cost Calculator</h2>
          <PowerEnergySim />
        </section>

        <section className="card" aria-labelledby="formula-title">
          <h2 id="formula-title">Energy Formulas</h2>
          <span className="formula">Power P = V × I = I²R  |  Energy E = P × t  (kWh = W × hours / 1000)</span>
        </section>

        <section className="card" aria-labelledby="quiz-title">
          <h2 id="quiz-title">Knowledge Check</h2>
          <Quiz questions={questions} moduleId="power-energy" />
        </section>

        <nav className="lesson-navigation" aria-label="Module navigation">
          <Link href="/pages/series-parallel"><span><small>Previous</small>Series–Parallel</span><span aria-hidden="true">←</span></Link>
          <Link href="/pages/home-electricity"><span><small>Next</small>Home Wiring</span><span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </main>
  );
}
