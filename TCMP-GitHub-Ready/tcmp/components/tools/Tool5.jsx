'use client';
import { useState } from 'react';
import Field from '../Field';
import ResultBox from '../ResultBox';
import genPlan from '../../lib/genPlan';

export default function Tool5() {
  const [role, setRole] = useState('');
  const [urg, setUrg] = useState('3');
  const [hrs, setHrs] = useState('5');
  const [status, setStatus] = useState('');
  const [res, setRes] = useState('');
  const ok = role.trim();

  return (
    <div className="toolcard">
      <div className="toolhead">
        <div className="toolicon">📅</div>
        <div>
          <div className="toolbadge">Tool 05</div>
          <div className="toolname">90-Day Move Plan Generator</div>
        </div>
      </div>
      <div className="toolbody">
        <p className="tooldesc">
          Enter your target role, timeline, and weekly hours. The tool generates a full week-by-week 90-day plan with milestones, time allocation, and a weekly tracking system.
        </p>
        <Field label="Target Role Title">
          <input
            type="text"
            value={role}
            onChange={e => setRole(e.target.value)}
            placeholder="e.g. Senior Business Analyst at a fintech company"
          />
        </Field>
        <div className="twocol">
          <Field label="Timeline Urgency">
            <select value={urg} onChange={e => setUrg(e.target.value)}>
              <option value="1">Urgent (4-6 weeks)</option>
              <option value="2">Moderate (2-3 months)</option>
              <option value="3">Standard (3-4 months)</option>
            </select>
          </Field>
          <Field label="Hours Available Per Week">
            <select value={hrs} onChange={e => setHrs(e.target.value)}>
              <option value="3">3 hours / week</option>
              <option value="5">5 hours / week</option>
              <option value="8">8 hours / week</option>
              <option value="10">10+ hours / week</option>
            </select>
          </Field>
        </div>
        <Field label="Current Status (optional)">
          <input
            type="text"
            value={status}
            onChange={e => setStatus(e.target.value)}
            placeholder="e.g. Employed full-time, contract ending in 3 months"
          />
        </Field>
        <button
          className="btnprimary"
          style={{ opacity: ok ? 1 : 0.4, cursor: ok ? 'pointer' : 'not-allowed' }}
          onClick={() => ok && setRes(genPlan(role, urg, hrs, status))}
        >
          Generate My 90-Day Plan
        </button>
        {res && <ResultBox label="Your 90-Day Move Plan" text={res} />}
      </div>
    </div>
  );
}
