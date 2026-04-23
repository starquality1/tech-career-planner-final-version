'use client';
import { useState } from 'react';
import Field from '../Field';
import ResultBox from '../ResultBox';
import genCV from '../../lib/genCV';

export default function Tool4() {
  const [bullets, setBullets] = useState('');
  const [target, setTarget] = useState('');
  const [res, setRes] = useState('');
  const ok = bullets.trim() && target.trim();

  return (
    <div className="toolcard">
      <div className="toolhead">
        <div className="toolicon">✍️</div>
        <div>
          <div className="toolbadge">Tool 04</div>
          <div className="toolname">CV / Resume Repositioning Tool</div>
        </div>
      </div>
      <div className="toolbody">
        <p className="tooldesc">
          Paste up to 5 CV / Resume bullet points and your target role. The tool will rewrite passive language, add outcome prompts, and provide 3 core themes and a headline suggestion for your target role.
        </p>
        <Field label="CV / Resume Bullet Points (one per line, up to 5)">
          <textarea
            value={bullets}
            onChange={e => setBullets(e.target.value)}
            placeholder={"- Responsible for managing stakeholder meetings\n- Worked on Agile delivery projects\n- Involved in producing business requirements"}
            style={{ minHeight: 130 }}
          />
        </Field>
        <Field label="Target Role Title">
          <input
            type="text"
            value={target}
            onChange={e => setTarget(e.target.value)}
            placeholder="e.g. Senior Business Analyst"
          />
        </Field>
        <button
          className="btnprimary"
          style={{ opacity: ok ? 1 : 0.4, cursor: ok ? 'pointer' : 'not-allowed' }}
          onClick={() => ok && setRes(genCV(bullets, target))}
        >
          Reposition My CV / Resume Bullets
        </button>
        {res && <ResultBox label="Your CV / Resume Repositioning Report" text={res} />}
      </div>
    </div>
  );
}
