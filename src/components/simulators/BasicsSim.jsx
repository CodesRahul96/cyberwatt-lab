'use client';
import { useState } from 'react';

export default function BasicsSim() {
  const [voltage, setVoltage] = useState(6);
  const [resistance, setResistance] = useState(6);
  const [isClosed, setIsClosed] = useState(false);

  const current = isClosed ? voltage / resistance : 0;
  const power = isClosed ? (voltage * voltage) / resistance : 0;

  return (
    <div className="simulator-grid">
      <div className="sim-panel">
        <h3>Circuit Parameters & Controls</h3>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="basicVoltageRange">Source Voltage: <strong>{voltage.toFixed(1)} V</strong></label>
            <div className="input-pair">
              <input
                id="basicVoltageRange"
                type="range"
                min="0"
                max="24"
                step="0.5"
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
              />
              <input
                id="basicVoltageNumber"
                type="number"
                min="0"
                max="24"
                step="0.5"
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                aria-label="Source voltage in Volts"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="basicResRange">Load Resistance: <strong>{resistance.toFixed(1)} Ω</strong></label>
            <div className="input-pair">
              <input
                id="basicResRange"
                type="range"
                min="1"
                max="24"
                step="0.5"
                value={resistance}
                onChange={(e) => setResistance(Number(e.target.value))}
              />
              <input
                id="basicResNumber"
                type="number"
                min="1"
                max="24"
                step="0.5"
                value={resistance}
                onChange={(e) => setResistance(Number(e.target.value))}
                aria-label="Load resistance in Ohms"
              />
            </div>
          </div>

          <label className="switch-row">
            <span>Circuit Switch Status: <strong>{isClosed ? "CLOSED (ON)" : "OPEN (OFF)"}</strong></span>
            <input
              id="circuitSwitch"
              type="checkbox"
              checked={isClosed}
              onChange={(e) => setIsClosed(e.target.checked)}
            />
          </label>
        </div>

        <div className="preset-row mt-14">
          <span className="preset-label">Quick Voltage Presets:</span>
          <div className="btn-group">
            <button type="button" className="button secondary small" onClick={() => setVoltage(1.5)}>1.5V (AA)</button>
            <button type="button" className="button secondary small" onClick={() => setVoltage(5.0)}>5V (USB)</button>
            <button type="button" className="button secondary small" onClick={() => setVoltage(9.0)}>9V Battery</button>
            <button type="button" className="button secondary small" onClick={() => setVoltage(12.0)}>12V DC</button>
          </div>
        </div>

        <div className="result-grid mt-18">
          <div className="result"><span>Voltage (V)</span><strong>{voltage.toFixed(1)} V</strong></div>
          <div className="result"><span>Current (I)</span><strong>{current.toFixed(2)} A</strong></div>
          <div className="result"><span>Load Power (P)</span><strong>{power.toFixed(2)} W</strong></div>
          <div className="result"><span>Resistance (R)</span><strong>{resistance.toFixed(1)} Ω</strong></div>
        </div>
      </div>

      <div className="sim-panel sticky">
        <h3>Live Circuit Schematic & Electron Animation</h3>
        <div className="visual-stage">
          <svg className="circuit-svg" viewBox="0 0 520 290" role="img" aria-label="Source, switch, load diagram">
            {/* Wires */}
            <path className={`circuit-wire ${isClosed ? 'active' : ''}`} d="M110 70H215" />
            <path className={`circuit-wire ${isClosed ? 'active' : ''}`} d="M300 70H410V220H310" />
            <path className={`circuit-wire ${isClosed ? 'active' : ''}`} d="M210 220H110V70" />

            {/* Electron Flow Dots */}
            {isClosed && current > 0 && (
              <g className="electron-flow">
                <circle cx="160" cy="70" r="3" fill="#22d3ee" className="pulse-dot-1" />
                <circle cx="360" cy="70" r="3" fill="#22d3ee" className="pulse-dot-2" />
                <circle cx="410" cy="140" r="3" fill="#22d3ee" className="pulse-dot-3" />
                <circle cx="110" cy="140" r="3" fill="#22d3ee" className="pulse-dot-4" />
              </g>
            )}

            {/* Switch Blade */}
            <line
              className="circuit-wire"
              x1="215"
              y1="70"
              x2={isClosed ? "300" : "282"}
              y2={isClosed ? "70" : "35"}
              stroke={isClosed ? "#22d3ee" : "#f87171"}
              strokeWidth="4"
            />
            <circle className="circuit-component" cx="215" cy="70" r="7" />
            <circle className="circuit-component" cx="300" cy="70" r="7" />

            {/* Power Source Symbol */}
            <line className="circuit-component" x1="92" y1="125" x2="128" y2="125" />
            <line className="circuit-component" x1="100" y1="160" x2="120" y2="160" />
            <text x="75" y="120" fill="#22c55e" fontSize="14" fontWeight="800">+</text>
            <text x="75" y="170" fill="#f87171" fontSize="14" fontWeight="800">-</text>

            {/* Load Resistor & Bulb Glow */}
            <path className="circuit-component" d="M210 220l12-18 18 36 18-36 18 36 18-36 16 18" />
            <circle
              className={`lamp-glow ${isClosed && voltage > 0 ? 'active' : ''}`}
              cx="260"
              cy="220"
              r="54"
              style={{ opacity: isClosed ? Math.min(1, power / 24) : 0 }}
            />

            <text className="circuit-label" x="70" y="147">Source ({voltage.toFixed(1)}V)</text>
            <text className="circuit-label" x="250" y="25">Switch ({isClosed ? 'Closed' : 'Open'})</text>
            <text className="circuit-label" x="260" y="275">{resistance.toFixed(1)} Ω Load</text>
          </svg>
        </div>

        <div className="status mt-14">
          <span className={`status-dot ${isClosed ? 'active' : ''}`} />
          <div>
            <strong>{isClosed ? "Closed Loop Active" : "Open Circuit"}</strong>
            <span>{isClosed ? `Current is flowing at ${current.toFixed(2)} A. Power dissipated by load is ${power.toFixed(2)} W.` : "Voltage difference exists across terminals, but open switch prevents current flow."}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
