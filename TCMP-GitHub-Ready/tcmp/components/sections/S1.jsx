'use client';
import { useState } from 'react';
import NavButtons from '../NavButtons';
import Field from '../Field';
import Tool1 from '../tools/Tool1';

const SIGNALS = [
  'You have not had a meaningful pay increase in the last 18 months',
  'You are regularly doing the work of someone one level above your title',
  'You know more than colleagues who earn significantly more than you',
  'Your contributions are routinely absorbed into the team with no individual recognition',
  'You feel overqualified for at least 60% of your day-to-day tasks',
  'You have stopped bringing ideas to your manager because they rarely get acted on',
  'You dread performance reviews because the outcome never reflects your effort',
  'You could write your job description from memory in under ten minutes',
  'You have not learned a significant new skill in your current role in over a year',
  'You have applied for internal promotions and been told not yet more than once',
];

const GAP_FIELDS = [
  ['Current job title', 'e.g. Business Analyst'],
  ['Current base salary (approximate)', 'e.g. £52,000'],
  ['The title that better reflects what you actually do', 'e.g. Senior Business Analyst or Product Analyst'],
  ['Estimated market rate for that title in your sector', 'e.g. £65,000-£75,000 (use Tool 01 above to confirm)'],
  ['Estimated salary gap', 'e.g. approximately £15,000 per year'],
  ['One achievement in the last 12 months your employer has not formally recognised', 'Be specific: what did it change, save, or improve?'],
];

function getVerdict(sc) {
  if (sc <= 2) return { l: 'Low Signal', m: 'There are some signs of friction, but a move now may be premature. Work through this system to assess whether your timing is right.' };
  if (sc <= 5) return { l: 'Moderate Signal', m: 'You are not where you should be. A deliberate move in the next 6 months makes sense. Do not wait for it to get worse.' };
  if (sc <= 8) return { l: 'Strong Signal', m: 'You are significantly under-positioned. Your market value almost certainly exceeds your current package. Start your move now.' };
  return { l: 'Critical Signal', m: 'You needed to move 12 months ago. Your positioning is weakening and your skills may be stagnating. This is urgent.' };
}

export default function S1({ go }) {
  const [ch, setCh] = useState(Array(10).fill(false));
  const tog = i => setCh(c => c.map((v, idx) => idx === i ? !v : v));
  const sc = ch.filter(Boolean).length;
  const v = getVerdict(sc);

  return (
    <div className="page">
      <div className="seceyebrow">Section 01</div>
      <h1 className="sectitle">Current Position Audit</h1>
      <p className="secintro">Before you can plan a move, you need to be specific about why you are making one. Most professionals know they are stuck but cannot articulate it precisely enough to fix it. This section closes that gap.</p>

      <div className="blk">
        <h3>Why Specificity Matters Before You Apply</h3>
        <p>Unfocused job searching produces unfocused results. If you cannot name your problem clearly, you will apply for roles that replicate it. A new company with the same structure and the same title is not a move. It is a lateral shuffle at best.</p>
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 1.1</div>
        <h3>The Stuck Signals Checklist</h3>
        <p className="exdesc">Mark every statement that is true for your current situation. Be honest.</p>
        {SIGNALS.map((s, i) => (
          <div key={i} className="chkitem" onClick={() => tog(i)}>
            <div className={`chkbox${ch[i] ? ' chkboxon' : ''}`} />
            <span className={`chktxt${ch[i] ? ' chktxton' : ''}`}>{s}</span>
          </div>
        ))}
        {sc > 0 && (
          <div className="scorebox">
            <div className="scorebig">{sc}<span style={{ fontSize: 22, color: 'rgba(201,168,76,0.5)' }}>/10</span></div>
            <div style={{ flex: 1 }}>
              <div className="scorehead">{v.l}</div>
              <div className="scoremsg">{v.m}</div>
            </div>
          </div>
        )}
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 1.2</div>
        <h3>The Position Gap Calculator</h3>
        <p className="exdesc">Answer each question specifically. The gap between your current title and your actual contribution level is your primary argument in every future interview and salary negotiation.</p>
        {GAP_FIELDS.map(([l, p], i) => (
          <Field key={i} label={l}>
            <input type="text" placeholder={p} />
          </Field>
        ))}
        <div className="infobox" style={{ marginTop: 6, marginBottom: 0 }}>
          <strong>Output:</strong> Your position gap. Keep this number in mind. It tells you exactly how much you are leaving on the table by staying where you are.
        </div>
      </div>

      <div className="blk">
        <h3>The Three Root Causes of Stagnation</h3>
        <ul>
          <li><strong>Visibility gap:</strong> You do strong work but no one in a hiring position knows about it. Solution: repositioning and profile building before and alongside your applications.</li>
          <li><strong>Positioning gap:</strong> You are in the right field but the wrong tier, sector, or company type. Solution: targeted applications to environments that pay and value your function appropriately.</li>
          <li><strong>Skill ceiling:</strong> You have outgrown your current technical level. Solution: identify the specific gap and address it in weeks, not years, alongside your move.</li>
        </ul>
      </div>

      <Tool1 />
      <NavButtons go={go} back="welcome" backLabel="Overview" next="s2" nextLabel="Continue to Section 02: Market Value" />
      <div className="pagefooter">© Esther Speaks. All rights reserved. For personal use only.</div>
    </div>
  );
}
