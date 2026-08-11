import Link from 'next/link';
import HomeElectricitySim from '@/components/simulators/HomeElectricitySim';
import Quiz from '@/components/Quiz';

const questions = [
  {
    question: 'Why do home electrical systems rate total supply capacity in Volt-Amperes (VA) rather than Watts?',
    options: ['VA accounts for apparent power including reactive loads like motors and AC compressors', 'VA is only used for direct current', 'VA represents battery voltage', 'VA is cheaper to measure'],
    answer: 0,
    explanation: 'Apparent Power (VA) = Real Power (W) / Power Factor (PF). Inductive home appliances lower the power factor.',
  },
  {
    question: 'What triggers a home Miniature Circuit Breaker (MCB) to trip?',
    options: ["Total current exceeds the breaker's safe rated capacity", 'Voltage exceeds 100 V', 'Power factor reaches 1.0', 'When appliances are turned off'],
    answer: 0,
    explanation: "MCBs trip to protect wiring from overheating caused by overcurrent or short circuits.",
  },
];

export const metadata = { title: 'Home Electricity Simulator | Cyberwatt' };

export default function HomeElectricityPage() {
  return (
    <main id="main-content" className="page-shell">
      <section className="lesson-hero">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Module 05</span>
        </nav>
        <p className="eyebrow">Applied Systems • Module 05</p>
        <h1>Home Electricity <span>Simulator</span></h1>
        <p className="lesson-summary">Configure active appliances, monitor total VA load against main breaker limits, and test overload trip conditions.</p>
        <div className="lesson-meta">
          <span className="pill">Applied</span><span className="pill">±30 mins</span>
        </div>
      </section>

      <div className="lesson-layout">
        <section className="card" aria-labelledby="sim-title">
          <h2 id="sim-title">Household Appliance & Breaker Simulator</h2>
          <HomeElectricitySim />
        </section>

        <section className="card" aria-labelledby="quiz-title">
          <h2 id="quiz-title">Knowledge Check</h2>
          <Quiz questions={questions} moduleId="home" />
        </section>

        <nav className="lesson-navigation" aria-label="Module navigation">
          <Link href="/pages/power-energy"><span><small>Previous</small>Energy</span><span aria-hidden="true">←</span></Link>
          <Link href="/pages/safety-multimeter"><span><small>Next</small>Safety</span><span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </main>
  );
}
