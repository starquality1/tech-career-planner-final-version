'use client';
import { useState } from 'react';
import Field from '../Field';
import ResultBox from '../ResultBox';
import genJD from '../../lib/genJD';

export default function Tool2() {
  const [jd, setJd] = useState('');
  const [bg, setBg] = useState('');
  const [res, setRes] = useState('');
  const ok = jd.trim();

  return (
    <div className="toolcard">
      <div className="toolhead">
        <div className="toolicon">🔍</div>
        <div>
          <div className="toolbadge">Tool 02</div>
          <div className="toolname">Job Description Analyser</div>
        </div>
      </div>
      <div className="toolbody">
        <p className="tooldesc">
          Paste a job description. The tool will identify required skills, hidden expectations, deal-breaker gaps, JD quality, red flags, and your optimal application angle.
        </p>
        <Field label="Paste the Job Description">
          <textarea
            value={jd}
            onChange={e => setJd(e.target.value)}
            placeholder="Paste the full job description here..."
            style={{ minHeight: 140 }}
          />
        </Field>
        <Field label="Your Background (optional — helps tailor the analysis)">
          <input
            type="text"
            value={bg}
            onChange={e => setBg(e.target.value)}
            placeholder="e.g. 6 years in financial services, strong SQL background"
          />
        </Field>
        <button
          className="btnprimary"
          style={{ opacity: ok ? 1 : 0.4, cursor: ok ? 'pointer' : 'not-allowed' }}
          onClick={() => ok && setRes(genJD(jd, bg))}
        >
          Analyse This JD
        </button>
        {res && <ResultBox label="JD Analysis" text={res} />}
      </div>
    </div>
  );
}
