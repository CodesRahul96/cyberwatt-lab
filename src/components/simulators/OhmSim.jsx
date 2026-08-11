'use client';
import { useState } from 'react';

export default function OhmSim() {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(10);

  const current = voltage / resistance;
  const power = voltage * current;
  const conductance = 1 / resistance;

  const cx = 50 + (voltage / 24) * 420;
  const cy = 240 - (current / 4.8) * 190;

  return (
    <div className="simulator-grid">
      <div className="sim-panel">
        <h3>Ohm's Law Variables</h3>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="ohmVRange">Voltage (V): <strong>{voltage.toFixed(1)} V</strong></label>
            <div className="input-pair">
              <input
                id="ohmVRange"
                type="range"
                min="0"
                max="24"
                step="0.5"
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
              />
              <input
                id="ohmVNumber"
                type="number"
                min="0"
                max="24"
                step="0.5"
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                aria-label="Voltage in Volts"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="ohmRRange">Resistance (R): <strong>{resistance.toFixed(1)} Ω</strong></label>
            <div className="input-pair">
              <input
                id="ohmRRange"
                type="range"
                min="1"
                max="50"
                step="1"
                value={resistance}
                onChange={(e) => setResistance(Number(e.target.value))}
              />
              <input
                id="ohmRNumber"
                type="number"
                min="1"
                max="50"
                step="1"
                value={resistance}
                onChange={(e) => setResistance(Number(e.target.value))}
                aria-label="Resistance in Ohms"
              />
            </div>
          </div>
        </div>

        <div className="preset-row mt-14">
          <span className="preset-label">Resistance Presets:</span>
          <div className="btn-group">
            <button type="button" className="button secondary small" onClick={() => setResistance(4)}>4 Ω (Speaker)</button>
            <button type="button" className="button secondary small" onClick={() => setResistance(10)}>10 Ω (Heating Element)</button>
            <button type="button" className="button secondary small" onClick={() => setResistance(25)}>25 Ω (Resistor)</button>
            <button type="button" className="button secondary small" onClick={() => setResistance(50)}>50 Ω (Coax Line)</button>
          </div>
        </div>

        <div className="result-grid mt-18">
          <div className="result"><span>Voltage (V)</span><strong>{voltage.toFixed(1)} V</strong></div>
          <div className="result"><span>Current (I = V/R)</span><strong>{current.toFixed(2)} A</strong></div>
          <div className="result"><span>Resistance (R = V/I)</span><strong>{resistance.toFixed(1)} Ω</strong></div>
          <div className="result"><span>Power (P = V×I)</span><strong>{power.toFixed(2)} W</strong></div>
          <div className="result"><span>Conductance (G = 1/R)</span><strong>{conductance.toFixed(3)} S (Siemens)</strong></div>
        </div>
      </div>

      <div className="sim-panel sticky">
        <h3>Interactive I–V Slope Graph</h3>
        <div className="visual-stage">
          <svg className="circuit-svg" viewBox="0 0 500 280" role="img" aria-label="I-V Curve Graph">
            {/* Grid background lines */}
            <line x1="50" y1="187" x2="470" y2="187" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="50" y1="135" x2="470" y2="135" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="50" y1="82" x2="470" y2="82" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

            <line x1="155" y1="240" x2="155" y2="30" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="260" y1="240" x2="260" y2="30" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="365" y1="240" x2="365" y2="30" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

            {/* Axes */}
            <line x1="50" y1="240" x2="470" y2="240" stroke="#475569" strokeWidth="2" />
            <line x1="50" y1="240" x2="50" y2="30" stroke="#475569" strokeWidth="2" />

            {/* Dynamic I-V Line */}
            <line x1="50" y1="240" x2={50 + 420} y2={240 - ((24 / resistance) / 4.8) * 190} stroke="#22d3ee" strokeWidth="3" />

            {/* Active Data Point */}
            <circle cx={cx} cy={cy} r="8" fill="#facc15" stroke="#020617" strokeWidth="2" />
            <line x1={cx} y1={cy} x2={cx} y2="240" stroke="#facc15" strokeWidth="1" strokeDasharray="3 3" />
            <line x1={cx} y1={cy} x2="50" y2={cy} stroke="#facc15" strokeWidth="1" strokeDasharray="3 3" />

            <text x="250" y="270" fill="#a8b5c7" fontSize="12" fontWeight="600">Voltage V (Volts)</text>
            <text x="15" y="140" fill="#a8b5c7" fontSize="12" fontWeight="600" transform="rotate(-90 15 140)">Current I (Amps)</text>
          </svg>
        </div>
        <div className="status mt-14">
          <span className="status-dot active" />
          <div>
            <strong>Linear Ohmic Relationship</strong>
            <span>Slope = 1 / R = {conductance.toFixed(3)} S. Higher resistance makes the graph slope shallower.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
