import Link from 'next/link';
import SeriesParallelSim from '@/components/simulators/SeriesParallelSim';
import Quiz from '@/components/Quiz';

const questions = [
  {
    question: 'In a series circuit with two resistors R1 and R2, how does total current compare to branch currents?',
    options: ['Current is identical through every component', 'Current divides equally between R1 and R2', 'Total current equals the product of branch currents', 'Current only flows through the smaller resistor'],
    answer: 0,
    explanation: 'In series, there is only one continuous path for charge flow, so I_total = I_1 = I_2.',
  },
  {
    question: 'In a parallel circuit with two 10 Ω resistors connected across 12 V, what is the total equivalent resistance?',
    options: ['5 Ω', '20 Ω', '10 Ω', '2.5 Ω'],
    answer: 0,
    explanation: 'For two identical resistors in parallel, R_eq = R / 2 = 10 / 2 = 5 Ω.',
  },
  {
    question: 'What happens to the remaining bulb in a parallel lighting circuit if one bulb burns out (open circuit)?',
    options: ['Stays lit at normal brightness', 'Goes dark completely', 'Glows twice as bright', 'Flickers violently'],
    answer: 0,
    explanation: 'Parallel branches have independent voltage paths across the power supply.',
  },
];

export const metadata = { title: 'Series & Parallel Circuits | Cyberwatt' };

export default function SeriesParallelPage() {
  return (
    <main id="main-content" className="page-shell">
      <section className="lesson-hero">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Module 03</span>
        </nav>
        <p className="eyebrow">Topologies • Module 03</p>
        <h1>Series & <span>Parallel</span> Circuits</h1>
        <p className="lesson-summary">Compare equivalent resistance, voltage distribution, and current division across series and parallel loads.</p>
        <div className="lesson-meta">
          <span className="pill">Intermediate</span><span className="pill">±25 mins</span>
        </div>
      </section>

      <div className="lesson-layout">
        <section className="card" aria-labelledby="sim-title">
          <h2 id="sim-title">Interactive Topology Comparison</h2>
          <SeriesParallelSim />
        </section>

        <section className="card" aria-labelledby="formula-title">
          <h2 id="formula-title">Governing Equations</h2>
          <p><strong>Series:</strong> R_eq = R1 + R2 | I_total = I1 = I2 | V_total = V1 + V2</p>
          <p><strong>Parallel:</strong> 1/R_eq = 1/R1 + 1/R2 | V_total = V1 = V2 | I_total = I1 + I2</p>
        </section>

        <section className="card" aria-labelledby="quiz-title">
          <h2 id="quiz-title">Knowledge Check</h2>
          <Quiz questions={questions} moduleId="series-parallel" />
        </section>

        <nav className="lesson-navigation" aria-label="Module navigation">
          <Link href="/pages/ohm-law"><span><small>Previous</small>Ohm's Law</span><span aria-hidden="true">←</span></Link>
          <Link href="/pages/power-energy"><span><small>Next</small>Energy</span><span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </main>
  );
}
