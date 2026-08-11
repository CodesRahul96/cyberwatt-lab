'use client';
import { useState } from 'react';

export default function SafetyMultimeterSim() {
  const [mode, setMode] = useState('V_DC');
  const [target, setTarget] = useState('BATTERY_9V');

  let lcdText = '0.00 V';
  let warningText = 'Select mode to test.';
  let warningColor = 'var(--muted)';

  if (mode === 'V_DC') {
    if (target === 'BATTERY_9V') {
      lcdText = '9.15 V DC';
      warningText = 'Safe measurement: Correct DC Voltage range selected for 9V battery.';
      warningColor = 'var(--green)';
    } else if (target === 'MAINS_120V') {
      lcdText = '0.00 V';
      warningText = 'Incorrect setting: DC mode used on AC mains voltage.';
      warningColor = 'var(--yellow)';
    } else {
      lcdText = '0.00 V';
      warningText = 'Safe: Circuit de-energized.';
      warningColor = 'var(--muted)';
    }
  } else if (mode === 'V_AC') {
    if (target === 'MAINS_120V') {
      lcdText = '120.4 V AC';
      warningText = 'Safe measurement: AC Voltage mode selected for home wall socket.';
      warningColor = 'var(--green)';
    } else {
      lcdText = '0.0 V AC';
      warningText = 'Safe: AC voltage range active.';
      warningColor = 'var(--muted)';
    }
  } else if (mode === 'RESISTANCE') {
    if (target === 'MAINS_120V') {
      lcdText = 'BLOWN FUSE / ERR';
      warningText = 'DANGER! Never measure resistance on energized mains circuits! Meter fuse blown.';
      warningColor = 'var(--red)';
    } else if (target === 'BATTERY_9V') {
      lcdText = 'ERR / OVERLOAD';
      warningText = 'Warning: Measuring resistance on live voltage source damages meter.';
      warningColor = 'var(--red)';
    } else {
      lcdText = '10.2 Ω';
      warningText = 'Safe measurement: Resistance measured on isolated resistor.';
      warningColor = 'var(--green)';
    }
  } else if (mode === 'CURRENT_10A') {
    if (target === 'MAINS_120V' || target === 'BATTERY_9V') {
      lcdText = 'SHORT CIRCUIT!';
      warningText = 'CRITICAL HAZARD! Ammeter leads connected across voltage source causes direct short circuit!';
      warningColor = 'var(--red)';
    } else {
      lcdText = '0.52 A';
      warningText = 'Safe: Ammeter connected in series with load.';
      warningColor = 'var(--green)';
    }
  }

  return (
    <div className="simulator-grid">
      <div className="sim-panel">
        <h3>Digital Multimeter Controls</h3>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="multiModeSelect">Dial Selector Mode</label>
            <select
              id="multiModeSelect"
              className="button secondary"
              style={{ width: '100%', textAlign: 'left' }}
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="V_DC">DC Voltage (V=)</option>
              <option value="V_AC">AC Voltage (V~)</option>
              <option value="RESISTANCE">Resistance (Ω)</option>
              <option value="CURRENT_10A">10A High Current (A)</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="multiTargetSelect">Probe Connection Target</label>
            <select
              id="multiTargetSelect"
              className="button secondary"
              style={{ width: '100%', textAlign: 'left' }}
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            >
              <option value="BATTERY_9V">9V Transistor Battery</option>
              <option value="MAINS_120V">120V/220V AC Wall Socket</option>
              <option value="ISOLATED_RESISTOR">Isolated 10 Ω Resistor (Unpowered)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="sim-panel sticky">
        <h3>Multimeter Screen & Safety Feedback</h3>
        <div className="multimeter-stage">
          <div className="multimeter-display">{lcdText}</div>
        </div>
        <div className="status mt-14">
          <div><strong style={{ color: warningColor }}>{warningText}</strong></div>
        </div>
      </div>
    </div>
  );
}
