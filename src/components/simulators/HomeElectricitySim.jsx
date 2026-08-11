'use client';
import { useState } from 'react';

const initialAppliances = [
  { id: 'ac', name: 'Air Conditioner (1.5 HP)', power: 1100, pf: 0.85, defaultOn: true },
  { id: 'fridge', name: 'Refrigerator', power: 150, pf: 0.90, defaultOn: true },
  { id: 'tv', name: 'LED TV 55 inch', power: 110, pf: 0.95, defaultOn: true },
  { id: 'lights', name: 'LED Lighting (Home)', power: 80, pf: 0.98, defaultOn: true },
  { id: 'microwave', name: 'Microwave Oven', power: 1200, pf: 0.90, defaultOn: false },
  { id: 'iron', name: 'Clothes Iron', power: 1000, pf: 1.00, defaultOn: false },
  { id: 'kettle', name: 'Electric Water Kettle', power: 800, pf: 1.00, defaultOn: false },
];

export default function HomeElectricitySim() {
  const [maxVa, setMaxVa] = useState(2200);
  const [activeIds, setActiveIds] = useState(
    initialAppliances.filter((a) => a.defaultOn).map((a) => a.id)
  );

  function toggleAppliance(id) {
    setActiveIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function resetBreaker() {
    // Reset to only default light appliances
    setActiveIds(['fridge', 'tv', 'lights']);
  }

  let totalW = 0;
  let totalVa = 0;

  initialAppliances.forEach((app) => {
    if (activeIds.includes(app.id)) {
      totalW += app.power;
      totalVa += app.power / app.pf;
    }
  });

  const loadPct = Math.min(100, (totalVa / maxVa) * 100);
  const isTripped = totalVa > maxVa;

  return (
    <div className="simulator-grid">
      <div className="sim-panel">
        <h3>Main Panel Rating</h3>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="homeCapacitySelect">Service Entrance Breaker Limit (VA)</label>
            <select
              id="homeCapacitySelect"
              className="button secondary"
              style={{ width: '100%', textAlign: 'left' }}
              value={maxVa}
              onChange={(e) => setMaxVa(Number(e.target.value))}
            >
              <option value="1300">1,300 VA (Standard 6A Breaker @ 220V)</option>
              <option value="2200">2,200 VA (Standard 10A Breaker @ 220V)</option>
              <option value="3500">3,500 VA (16A Breaker @ 220V)</option>
              <option value="5500">5,500 VA (25A Breaker @ 220V)</option>
            </select>
          </div>
        </div>

        <h3 style={{ marginTop: '20px' }}>Appliance Load Toggles</h3>
        <div className="appliance-grid">
          {initialAppliances.map((app) => (
            <label key={app.id} className="appliance-card">
              <div className="appliance-info">
                <strong>{app.name}</strong>
                <span>{app.power} W • PF {app.pf}</span>
              </div>
              <input
                type="checkbox"
                checked={activeIds.includes(app.id)}
                onChange={() => toggleAppliance(app.id)}
              />
            </label>
          ))}
        </div>
      </div>

      <div className="sim-panel sticky">
        <h3>Main Circuit Breaker Monitor</h3>
        <div className="result-grid">
          <div className="result"><span>Real Active Power</span><strong>{Math.round(totalW)} W</strong></div>
          <div className="result"><span>Apparent Power</span><strong>{Math.round(totalVa)} VA</strong></div>
          <div className="result"><span>Capacity Utilized</span><strong>{loadPct.toFixed(1)}%</strong></div>
          <div className="result"><span>Power Factor Avg</span><strong>{(totalVa > 0 ? totalW / totalVa : 1).toFixed(2)}</strong></div>
        </div>

        <div style={{ marginTop: '16px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '8px', height: '16px', overflow: 'hidden' }}>
          <div
            style={{
              width: `${loadPct}%`,
              height: '100%',
              background: isTripped ? 'var(--red)' : loadPct > 80 ? 'var(--yellow)' : 'var(--cyan)',
              transition: 'width 0.3s ease, background 0.3s ease',
            }}
          />
        </div>

        <div className="status mt-14">
          <span className={`status-dot ${isTripped ? '' : 'active'}`} style={{ background: isTripped ? 'var(--red)' : 'var(--green)' }} />
          <div>
            <strong>{isTripped ? "BREAKER TRIPPED (OVERLOAD)!" : "Normal Safe Operation"}</strong>
            <span>{isTripped ? `Apparent load (${Math.round(totalVa)} VA) exceeds breaker limit (${maxVa} VA). Turn off high-wattage appliances.` : `Breaker running safely at ${loadPct.toFixed(1)}% capacity.`}</span>
          </div>
        </div>

        {isTripped && (
          <div className="mt-14" style={{ textAlign: 'center' }}>
            <button type="button" className="button small" onClick={resetBreaker}>
              Reset Circuit Breaker ⚡
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
