import Link from 'next/link';
import SafetyMultimeterSim from '@/components/simulators/SafetyMultimeterSim';
import Quiz from '@/components/Quiz';

const questions = [
  {
    question: 'What is the primary danger when attempting to measure voltage while multimeter leads are plugged into the 10A CURRENT jack?',
    options: ['A short circuit occurs through the meter, potentially causing an arc flash explosion', 'The meter displays inaccurate resistance', 'Nothing happens', 'The battery in the meter charges up'],
    answer: 0,
    explanation: 'Ammeter modes have nearly zero internal resistance. Connecting them parallel to voltage sources creates an immediate high-current short circuit.',
  },
  {
    question: 'Which multimeter mode should you select to check wire continuity (unbroken conductive path)?',
    options: ['Resistance / Continuity (Ω / Beeper)', 'AC Voltage (V~)', 'DC Current (mA)', 'Capacitance (F)'],
    answer: 0,
    explanation: 'Continuity mode sends a tiny test current to verify zero/low resistance loop.',
  },
];

export const metadata = { title: 'Safety & Multimeter Practice | Cyberwatt' };

export default function SafetyMultimeterPage() {
  return (
    <main id="main-content" className="page-shell">
      <section className="lesson-hero">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Module 06</span>
        </nav>
        <p className="eyebrow">Practical • Module 06</p>
        <h1>Safety & <span>Multimeter</span></h1>
        <p className="lesson-summary">Master essential safety rules and simulate digital multimeter lead configurations before measuring physical circuits.</p>
        <div className="lesson-meta">
          <span className="pill">Practical</span><span className="pill">±25 mins</span>
        </div>
      </section>

      <div className="lesson-layout">
        <section className="card" aria-labelledby="sim-title">
          <h2 id="sim-title">Virtual Multimeter Trainer</h2>
          <SafetyMultimeterSim />
        </section>

        <section className="card" aria-labelledby="quiz-title">
          <h2 id="quiz-title">Knowledge Check</h2>
          <Quiz questions={questions} moduleId="safety" />
        </section>

        <nav className="lesson-navigation" aria-label="Module navigation">
          <Link href="/pages/home-electricity"><span><small>Previous</small>Home Wiring</span><span aria-hidden="true">←</span></Link>
          <Link href="/"><span><small>Finish</small>Module Overview</span><span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </main>
  );
}
