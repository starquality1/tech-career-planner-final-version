'use client';
import { useState } from 'react';
import Field from '../Field';
import ResultBox from '../ResultBox';
import genMV from '../../lib/genMV';

const UK_LOCS = ['London','Manchester','Birmingham','Leeds','Edinburgh','Bristol','Remote (UK-wide)','Other UK'];
const US_LOCS = ['NYC / New York','SF / Bay Area','Seattle','Boston','Washington DC','Chicago','LA / Los Angeles','Austin','Denver','Atlanta','Miami','Remote (US)','Other US'];
const REGIONS = ['United Kingdom','United States','UAE / Middle East','Canada','Australia','Africa','Other'];
const INDUSTRIES = ['Financial Services / Fintech','Consultancy / Professional Services','Tech / SaaS','Public Sector / Government','Healthcare / NHS','Retail / eCommerce','Telecoms / Media','Insurance','Other'];

export default function Tool1() {
  const [role, setRole] = useState('');
  const [years, setYears] = useState('');
  const [ind, setInd] = useState('');
  const [tools, setTools] = useState('');
  const [loc, setLoc] = useState('London');
  const [region, setRegion] = useState('United Kingdom');
  const [res, setRes] = useState('');
  const ok = role && years && ind;
  const isUK = region === 'United Kingdom';
  const isUS = region === 'United States';
  const isUAE = region === 'UAE / Middle East';
  const hasLoc = isUK || isUS;

  const handleRegion = (e) => {
    const r = e.target.value;
    setRegion(r);
    setRes('');
    setLoc(r === 'United Kingdom' ? 'London' : r === 'United States' ? 'NYC / New York' : '');
  };

  const descText = isUK
    ? 'Enter your details. You will receive your UK salary range, positioning level, salary gap estimate, and the 3 factors that would most increase your market value.'
    : isUS
    ? 'Enter your details. You will receive your US salary range by city tier, positioning level, salary gap estimate, and market value factors.'
    : isUAE
    ? 'Enter your details. You will receive Dubai market salary figures in AED and USD, your positioning level, gap estimate, and market value factors.'
    : 'Enter your details. You will receive your positioning level, gap analysis, recommended next role title, and the factors that would most increase your market value. Local salary research links are included in the report.';

  return (
    <div className="toolcard">
      <div className="toolhead">
        <div className="toolicon">⚡</div>
        <div>
          <div className="toolbadge">Tool 01</div>
          <div className="toolname">Market Value Estimator</div>
        </div>
      </div>
      <div className="toolbody">
        <p className="tooldesc">{descText}</p>
        <div className="twocol">
          <Field label="Current Job Title">
            <input type="text" value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Business Analyst" />
          </Field>
          <Field label="Years of Experience">
            <input type="text" value={years} onChange={e => setYears(e.target.value)} placeholder="e.g. 5" />
          </Field>
        </div>
        <div className="twocol">
          <Field label="Industry / Sector">
            <select value={ind} onChange={e => setInd(e.target.value)}>
              <option value="">Select industry</option>
              {INDUSTRIES.map(o => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label="Your Region">
            <select value={region} onChange={handleRegion}>
              {REGIONS.map(o => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </div>
        {hasLoc && (
          <Field label={isUK ? 'UK Location' : 'US City / Tier'}>
            <select value={loc} onChange={e => setLoc(e.target.value)}>
              {(isUK ? UK_LOCS : US_LOCS).map(o => <option key={o}>{o}</option>)}
            </select>
          </Field>
        )}
        <Field label="Key Tools & Skills (comma separated)">
          <input type="text" value={tools} onChange={e => setTools(e.target.value)} placeholder="e.g. SQL, Jira, Power BI, Agile, Salesforce" />
        </Field>
        <button
          className="btnprimary"
          style={{ opacity: ok ? 1 : 0.4, cursor: ok ? 'pointer' : 'not-allowed' }}
          onClick={() => ok && setRes(genMV(role, years, ind, tools, loc, region))}
        >
          Estimate My Market Value
        </button>
        {res && <ResultBox label="Your Market Value Report" text={res} />}
      </div>
    </div>
  );
}
