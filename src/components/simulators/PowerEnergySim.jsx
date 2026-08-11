'use client';
import { useState } from 'react';

const appliancePresets = [
  { name: 'Custom Input', watts: 500 },
  { name: 'LED Light Bulb', watts: 12 },
  { name: 'Gaming Laptop', watts: 180 },
  { name: 'Refrigerated Cooler', watts: 250 },
  { name: 'Space Heater', watts: 1500 },
  { name: 'EV Charger (Level 1)', watts: 1920 },
];

export default function PowerEnergySim() {
  const [watts, setWatts] = useState(500);
  const [hours, setHours] = useState(8);
  const [rate, setRate] = useState(0.15);

  const dailyKwh = (watts * hours) / 1000;
  const monthlyKwh = dailyKwh * 30;
  const dailyCost = dailyKwh * rate;
  const monthlyCost = monthlyKwh * rate;
  const monthlyCo2 = monthlyKwh * 0.85; // ~0.85 lbs CO2 per kWh grid average

  return (
    <div className="simulator-grid">
      <div className="sim-panel">
        <h3>Energy Parameters</h3>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="pPresetSelect">Appliance Presets</label>
            <select
              id="pPresetSelect"
              className="button secondary"
              style={{ width: '100%', textAlign: 'left' }}
              onChange={(e) => {
                const w = Number(e.target.value);
                if (w > 0) setWatts(w);
              }}
            >
              {appliancePresets.map((p, idx) => (
                <option key={idx} value={p.watts}>{p.name} ({p.watts}W)</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="pWattsRange">Appliance Power: <strong>{watts} W</strong></label>
            <div className="input-pair">
              <input id="pWattsRange" type="range" min="10" max="3000" step="10" value={watts} onChange={(e) => setWatts(Number(e.target.value))} />
              <input id="pWattsNumber" type="number" min="10" max="3000" step="10" value={watts} onChange={(e) => setWatts(Number(e.target.value))} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="pHoursRange">Daily Usage: <strong>{hours} hrs/day</strong></label>
            <div className="input-pair">
              <input id="pHoursRange" type="range" min="0.5" max="24" step="0.5" value={hours} onChange={(e) => setHours(Number(e.target.value))} />
              <input id="pHoursNumber" type="number" min="0.5" max="24" step="0.5" value={hours} onChange={(e) => setHours(Number(e.target.value))} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="pRateRange">Utility Rate: <strong>${rate.toFixed(2)} / kWh</strong></label>
            <div className="input-pair">
              <input id="pRateRange" type="range" min="0.05" max="1.00" step="0.01" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
              <input id="pRateNumber" type="number" min="0.05" max="1.00" step="0.01" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
            </div>
          </div>
        </div>
      </div>

      <div className="sim-panel sticky">
        <h3>Calculated Projections & Footprint</h3>
        <div className="result-grid">
          <div className="result"><span>Daily Energy</span><strong>{dailyKwh.toFixed(2)} kWh</strong></div>
          <div className="result"><span>Monthly Energy</span><strong>{monthlyKwh.toFixed(1)} kWh</strong></div>
          <div className="result"><span>Daily Cost</span><strong>${dailyCost.toFixed(2)}</strong></div>
          <div className="result"><span>Monthly Cost</span><strong>${monthlyCost.toFixed(2)}</strong></div>
          <div className="result"><span>Est. Carbon Footprint</span><strong>~{monthlyCo2.toFixed(1)} lbs CO₂/mo</strong></div>
        </div>
      </div>
    </div>
  );
}
