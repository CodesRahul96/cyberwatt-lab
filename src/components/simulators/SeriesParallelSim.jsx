'use client';
import { useState } from 'react';

export default function SeriesParallelSim() {
  const [mode, setMode] = useState('series');
  const [voltage, setVoltage] = useState(12);
  const [r1, setR1] = useState(10);
  const [r2, setR2] = useState(10);

  const isSeries = mode === 'series';
  let req = 0, iTotal = 0, v1 = 0, v2 = 0, i1 = 0, i2 = 0;

  if (isSeries) {
    req = r1 + r2;
    iTotal = req > 0 ? voltage / req : 0;
    i1 = iTotal;
    i2 = iTotal;
    v1 = iTotal * r1;
    v2 = iTotal * r2;
  } else {
    req = (r1 * r2) / (r1 + r2);
    iTotal = req > 0 ? voltage / req : 0;
    v1 = voltage;
    v2 = voltage;
    i1 = voltage / r1;
    i2 = voltage / r2;
  }

  return (
    <div className="simulator-grid">
      <div className="sim-panel">
        <h3>Circuit Configuration & Controls</h3>
        <div className="field-grid">
          <div className="field">
            <label>Topology Selection</label>
            <div className="input-pair">
              <label className="switch-row" style={{ flex: 1, margin: 0 }}>
                <span>Series Circuit</span>
                <input type="radio" name="spMode" value="series" checked={isSeries} onChange={() => setMode('series')} />
              </label>
              <label className="switch-row" style={{ flex: 1, margin: 0 }}>
                <span>Parallel Circuit</span>
                <input type="radio" name="spMode" value="parallel" checked={!isSeries} onChange={() => setMode('parallel')} />
              </label>
            </div>
          </div>
          <div className="field">
            <label htmlFor="spVRange">Voltage Source: <strong>{voltage.toFixed(1)} V</strong></label>
            <div className="input-pair">
              <input id="spVRange" type="range" min="1" max="24" step="1" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} />
              <input id="spVNumber" type="number" min="1" max="24" step="1" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="spR1Range">Resistor R1: <strong>{r1.toFixed(1)} Ω</strong></label>
            <div className="input-pair">
              <input id="spR1Range" type="range" min="1" max="50" step="1" value={r1} onChange={(e) => setR1(Number(e.target.value))} />
              <input id="spR1Number" type="number" min="1" max="50" step="1" value={r1} onChange={(e) => setR1(Number(e.target.value))} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="spR2Range">Resistor R2: <strong>{r2.toFixed(1)} Ω</strong></label>
            <div className="input-pair">
              <input id="spR2Range" type="range" min="1" max="50" step="1" value={r2} onChange={(e) => setR2(Number(e.target.value))} />
              <input id="spR2Number" type="number" min="1" max="50" step="1" value={r2} onChange={(e) => setR2(Number(e.target.value))} />
            </div>
          </div>
        </div>

        <div className="preset-row mt-14">
          <span className="preset-label">Preset Matching Resistors:</span>
          <div className="btn-group">
            <button type="button" className="button secondary small" onClick={() => { setR1(10); setR2(10); }}>Identical (10Ω/10Ω)</button>
            <button type="button" className="button secondary small" onClick={() => { setR1(5); setR2(20); }}>Ratio 1:4 (5Ω/20Ω)</button>
            <button type="button" className="button secondary small" onClick={() => { setR1(20); setR2(20); }}>20Ω Pair</button>
          </div>
        </div>
      </div>

      <div className="sim-panel sticky">
        <h3>Schematic & Calculated Output</h3>
        <div className="visual-stage">
          <svg className="circuit-svg" viewBox="0 0 520 250" role="img" aria-label="Series vs Parallel Diagram">
            {/* Battery */}
            <line className="circuit-component" x1="60" y1="110" x2="60" y2="140" />
            <line className="circuit-component" x1="50" y1="120" x2="70" y2="120" />

            {isSeries ? (
              <>
                {/* Series loop */}
                <path className="circuit-wire active" d="M60 110V50H460V190H60V140" />
                <path className="circuit-component" d="M160 50l10-12 15 24 15-24 15 24 10-12" />
                <path className="circuit-component" d="M310 50l10-12 15 24 15-24 15 24 10-12" />
                <text className="circuit-label" x="200" y="25">R1 = {r1} Ω ({v1.toFixed(1)}V)</text>
                <text className="circuit-label" x="350" y="25">R2 = {r2} Ω ({v2.toFixed(1)}V)</text>
              </>
            ) : (
              <>
                {/* Parallel loops */}
                <path className="circuit-wire active" d="M60 110V50H460V190H60V140" />
                <path className="circuit-wire active" d="M260 50V190" />
                <path className="circuit-component" d="M260 90l-12 10 24 15-24 15 24 15-12 10" />
                <path className="circuit-component" d="M460 90l-12 10 24 15-24 15 24 15-12 10" />
                <text className="circuit-label" x="220" y="125">R1 = {r1} Ω</text>
                <text className="circuit-label" x="420" y="125">R2 = {r2} Ω</text>
              </>
            )}

            <text className="circuit-label" x="60" y="210">{voltage.toFixed(1)}V Supply</text>
          </svg>
        </div>

        <div className="result-grid mt-14">
          <div className="result"><span>Equivalent R</span><strong>{req.toFixed(2)} Ω</strong></div>
          <div className="result"><span>Total Current</span><strong>{iTotal.toFixed(2)} A</strong></div>
          <div className="result"><span>Voltage R1</span><strong>{v1.toFixed(1)} V</strong></div>
          <div className="result"><span>Voltage R2</span><strong>{v2.toFixed(1)} V</strong></div>
          <div className="result"><span>Current R1</span><strong>{i1.toFixed(2)} A</strong></div>
          <div className="result"><span>Current R2</span><strong>{i2.toFixed(2)} A</strong></div>
        </div>

        <div className="status mt-14">
          <span className="status-dot active" />
          <div>
            <strong>{isSeries ? "Series Circuit Active" : "Parallel Circuit Active"}</strong>
            <span>{isSeries ? `Voltage drops across loads (V1+V2 = ${voltage.toFixed(1)} V). Current remains constant.` : `Full ${voltage.toFixed(1)} V across both branches. Branch currents sum to total current.`}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
