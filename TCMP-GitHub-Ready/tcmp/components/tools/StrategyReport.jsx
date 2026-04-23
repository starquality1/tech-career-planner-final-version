'use client';
import { useState } from 'react';
import Field from '../Field';
import Sec from '../Sec';
import genStrategy from '../../lib/genStrategy';

const REGIONS = ['United Kingdom','United States','UAE / Middle East','Canada','Australia','Africa','Other'];

export default function StrategyReport() {
  const [level, setLevel] = useState('');
  const [ctitle, setCtitle] = useState('');
  const [ttitle, setTtitle] = useState('');
  const [undertitled, setUndertitled] = useState('not-sure');
  const [gapAmt, setGapAmt] = useState('');
  const [region, setRegion] = useState('United Kingdom');
  const [skills, setSkills] = useState('');
  const [gaps, setGaps] = useState('');
  const [redFlags, setRedFlags] = useState('no');
  const [angle, setAngle] = useState('');
  const [topPriority, setTopPriority] = useState('');
  const [recRole, setRecRole] = useState('');
  const [compTypes, setCompTypes] = useState('');
  const [passiveBullets, setPassiveBullets] = useState('some');
  const [noOutcomes, setNoOutcomes] = useState('some');
  const [urgency, setUrg] = useState('3');
  const [hours, setHours] = useState('5');
  const [minSal, setMinSal] = useState('');
  const [dealBreaker, setDealBreaker] = useState('');
  const [res, setRes] = useState('');
  const [copied, setCopied] = useState(false);

  const ok = level && (ttitle || recRole) && topPriority && urgency;

  const handleCopy = () => {
    if (!res) return;
    try {
      navigator.clipboard.writeText(res).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    } catch {
      const ta = document.createElement('textarea');
      ta.value = res;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch {}
      document.body.removeChild(ta);
    }
  };

  const handleDownload = () => {
    if (!res) return;
    try {
      const a = document.createElement('a');
      a.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(res);
      a.download = 'Tech_Career_Move_Strategy_Report.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
      const w = window.open();
      if (w) {
        w.document.write('<pre style="font-family:monospace;font-size:13px;padding:20px">' + res.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') + '</pre>');
        w.document.close();
      }
    }
  };

  const handleClear = () => {
    setLevel(''); setCtitle(''); setTtitle(''); setUndertitled('not-sure');
    setGapAmt(''); setRegion('United Kingdom'); setSkills(''); setGaps('');
    setRedFlags('no'); setAngle(''); setTopPriority(''); setRecRole('');
    setCompTypes(''); setPassiveBullets('some'); setNoOutcomes('some');
    setUrg('3'); setHours('5'); setMinSal(''); setDealBreaker(''); setRes('');
  };

  return (
    <div className="toolcard">
      <div className="toolhead">
        <div className="toolicon">📊</div>
        <div>
          <div className="toolbadge">Tool 06</div>
          <div className="toolname">Strategy Report Generator</div>
        </div>
      </div>
      <div className="toolbody">
        <p className="tooldesc">
          Enter your key outputs from Tools 01-05 and your Section 3 non-negotiables. The generator will synthesise everything into one clear, decisive career move strategy.
        </p>

        <Sec label="Tool 01 - Your Market Position">
          <div className="twocol">
            <Field label="Positioning Level (required)">
              <select value={level} onChange={e => setLevel(e.target.value)}>
                <option value="">Select level</option>
                <option>Junior</option>
                <option>Mid-level</option>
                <option>Senior</option>
              </select>
            </Field>
            <Field label="Your Region">
              <select value={region} onChange={e => setRegion(e.target.value)}>
                {REGIONS.map(o => <option key={o}>{o}</option>)}
              </select>
            </Field>
          </div>
          <div className="twocol">
            <Field label="Current Job Title">
              <input type="text" value={ctitle} onChange={e => setCtitle(e.target.value)} placeholder="e.g. Business Analyst" />
            </Field>
            <Field label="Target Role Title (required)">
              <input type="text" value={ttitle} onChange={e => setTtitle(e.target.value)} placeholder="e.g. Senior Business Analyst" />
            </Field>
          </div>
          <div className="twocol">
            <Field label="Are You Undertitled or Underpaid?">
              <select value={undertitled} onChange={e => setUndertitled(e.target.value)}>
                <option value="yes">Yes, almost certainly</option>
                <option value="not-sure">Not sure</option>
                <option value="no">No</option>
              </select>
            </Field>
            <Field label="Estimated Salary Gap (if known)">
              <input type="text" value={gapAmt} onChange={e => setGapAmt(e.target.value)} placeholder="e.g. £12,000 or $15,000" />
            </Field>
          </div>
        </Sec>

        <Sec label="Tool 02 - Your JD Analysis">
          <Field label="Key Skills Required in Your Target Role">
            <input type="text" value={skills} onChange={e => setSkills(e.target.value)} placeholder="e.g. SQL, Agile, Power BI, Stakeholder Management" />
          </Field>
          <Field label="Skills Currently Missing from Your Profile">
            <input type="text" value={gaps} onChange={e => setGaps(e.target.value)} placeholder="e.g. SQL, Azure, People Management" />
          </Field>
          <div className="twocol">
            <Field label="Did Your Target JD Contain Red Flags?">
              <select value={redFlags} onChange={e => setRedFlags(e.target.value)}>
                <option value="no">No red flags identified</option>
                <option value="yes">Yes, red flags found</option>
                <option value="na">Did not use Tool 02</option>
              </select>
            </Field>
            <Field label="Application Angle (from Tool 02 output)">
              <input type="text" value={angle} onChange={e => setAngle(e.target.value)} placeholder="e.g. Lead with data impact" />
            </Field>
          </div>
        </Sec>

        <Sec label="Tool 03 - Your Role Direction">
          <div className="twocol">
            <Field label="Your Top Priority (required)">
              <select value={topPriority} onChange={e => setTopPriority(e.target.value)}>
                <option value="">Select priority</option>
                <option value="salary">Higher Salary</option>
                <option value="remote">Flexibility / Remote Working</option>
                <option value="progression">Clear Progression Path</option>
                <option value="impact">High-Impact Work</option>
                <option value="stability">Stability / Security</option>
              </select>
            </Field>
            <Field label="Recommended Role from Tool 03">
              <input type="text" value={recRole} onChange={e => setRecRole(e.target.value)} placeholder="e.g. Senior Business Analyst" />
            </Field>
          </div>
          <Field label="Company Types to Target (from Tool 03 output)">
            <input type="text" value={compTypes} onChange={e => setCompTypes(e.target.value)} placeholder="e.g. Fintech, management consultancy, Series B tech" />
          </Field>
        </Sec>

        <Sec label="Tool 04 - Your CV / Resume Review">
          <div className="twocol">
            <Field label="Did Most Bullets Use Passive Language?">
              <select value={passiveBullets} onChange={e => setPassiveBullets(e.target.value)}>
                <option value="yes">Yes, most bullets were passive</option>
                <option value="some">Some were passive</option>
                <option value="no">No, already using active language</option>
              </select>
            </Field>
            <Field label="Did Most Bullets Lack Quantified Outcomes?">
              <select value={noOutcomes} onChange={e => setNoOutcomes(e.target.value)}>
                <option value="yes">Yes, most lacked outcomes</option>
                <option value="some">Some lacked outcomes</option>
                <option value="no">No, outcomes are clearly stated</option>
              </select>
            </Field>
          </div>
        </Sec>

        <Sec label="Tool 05 - Your 90-Day Plan">
          <div className="twocol">
            <Field label="Timeline Urgency (required)">
              <select value={urgency} onChange={e => setUrg(e.target.value)}>
                <option value="1">Urgent (4-6 weeks)</option>
                <option value="2">Moderate (2-3 months)</option>
                <option value="3">Standard (3-4 months)</option>
              </select>
            </Field>
            <Field label="Hours Available Per Week">
              <select value={hours} onChange={e => setHours(e.target.value)}>
                <option value="3">3 hours / week</option>
                <option value="5">5 hours / week</option>
                <option value="8">8 hours / week</option>
                <option value="10">10+ hours / week</option>
              </select>
            </Field>
          </div>
        </Sec>

        <Sec label="Your Non-Negotiables (from Section 3)">
          <div className="twocol">
            <Field label="Minimum Salary Floor">
              <input type="text" value={minSal} onChange={e => setMinSal(e.target.value)} placeholder="e.g. £65,000 or $90,000" />
            </Field>
            <Field label="Key Deal-Breaker or Non-Negotiable">
              <input type="text" value={dealBreaker} onChange={e => setDealBreaker(e.target.value)} placeholder="e.g. Full remote, no gambling or defence sector" />
            </Field>
          </div>
        </Sec>

        <button
          className="btnprimary"
          style={{ opacity: ok ? 1 : 0.4, cursor: ok ? 'pointer' : 'not-allowed', marginTop: 8 }}
          onClick={() => ok && setRes(genStrategy({ level,ctitle,ttitle,undertitled,gapAmt,region,skills,gaps,redFlags,angle,topPriority,recRole,compTypes,passiveBullets,noOutcomes,urgency,hours,minSal,dealBreaker }))}
        >
          Generate My Strategy Report
        </button>

        {res && (
          <div className="srbox">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#8A7B5E' }}>
                YOUR TECH CAREER MOVE STRATEGY REPORT
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  onClick={handleCopy}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: copied ? '#C9A84C' : '#1B2A4A', color: copied ? '#1B2A4A' : '#C9A84C', border: 'none', borderRadius: 2, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: 0.5, transition: 'all 0.2s' }}
                >
                  {copied ? 'Copied' : 'Copy Report'}
                </button>
                <button
                  onClick={handleDownload}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'transparent', color: '#1B2A4A', border: '1px solid #C9A84C', borderRadius: 2, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: 0.5, transition: 'all 0.2s' }}
                >
                  Download .txt
                </button>
                <button
                  onClick={handleClear}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'transparent', color: '#9B8E7A', border: '1px solid #D0C9BC', borderRadius: 2, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: 0.5, transition: 'all 0.2s' }}
                >
                  Clear &amp; Start Again
                </button>
              </div>
            </div>
            <pre>{res}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
