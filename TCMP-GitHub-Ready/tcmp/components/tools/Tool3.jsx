'use client';
import { useState } from 'react';
import ResultBox from '../ResultBox';
import genRD from '../../lib/genRD';

const PRIORITIES = ['salary', 'remote', 'progression', 'impact', 'stability'];
const LABELS = {
  salary: 'Higher Salary',
  remote: 'Flexibility / Remote Working',
  progression: 'Clear Progression Path',
  impact: 'High-Impact Work',
  stability: 'Stability / Security',
};

export default function Tool3() {
  const [vals, setVals] = useState({ salary: 3, remote: 3, progression: 3, impact: 3, stability: 3 });
  const [res, setRes] = useState('');

  const set = (k, v) => setVals(prev => ({ ...prev, [k]: Number(v) }));

  return (
    <div className="toolcard">
      <div className="toolhead">
        <div className="toolicon">🎯</div>
        <div>
          <div className="toolbadge">Tool 03</div>
          <div className="toolname">Role Direction Selector</div>
        </div>
      </div>
      <div className="toolbody">
        <p className="tooldesc">
          Rate each priority from 1 (low importance) to 5 (critical). The tool will identify your dominant profile and recommend the 3 role titles, company types, and positioning angle that best match your priorities.
        </p>
        {PRIORITIES.map(k => (
          <div key={k} className="sliderrow">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span className="flbl" style={{ marginBottom: 0 }}>{LABELS[k]}</span>
              <span style={{ fontFamily: 'Georgia, serif', fontSize: 16, color: '#C9A84C', fontWeight: 700 }}>{vals[k]}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={vals[k]}
              onChange={e => set(k, e.target.value)}
            />
            <div className="slidermeta">
              <span>Not a priority</span>
              <span>Critical</span>
            </div>
          </div>
        ))}
        <button
          className="btnprimary"
          style={{ marginTop: 8 }}
          onClick={() => setRes(genRD(vals))}
        >
          Generate My Role Direction
        </button>
        {res && <ResultBox label="Your Role Direction Report" text={res} />}
      </div>
    </div>
  );
}
