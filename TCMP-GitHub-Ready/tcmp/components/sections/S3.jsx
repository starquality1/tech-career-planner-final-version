'use client';
import NavButtons from '../NavButtons';
import Field from '../Field';
import Tool3 from '../tools/Tool3';

const TIERS = [
  { bg: '#1B2A4A', l: 'TIER 1 — DREAM COMPANIES', s: 'Companies where getting an offer would genuinely change your trajectory', ph: 'List 3-5 companies.\nFor each:\n* Why this specific company\n* One connection you have or could build there\n* Current open roles you have already found' },
  { bg: '#264070', l: 'TIER 2 — STRONG MATCHES', s: 'Realistic targets that represent a genuine step up', ph: 'List 5-8 companies.\nFor each:\n* Specific role you are targeting\n* Company size and stage\n* Why they are likely to value your background' },
  { bg: '#3A5A80', l: 'TIER 3 — STEPPING STONES', s: 'Solid moves that position you for Tier 1 and 2 in your next move', ph: 'List 3-5 companies.\nFor each:\n* What this role gives you that you currently lack\n* Maximum time you would stay (e.g. 18-24 months)\n* How it positions you for Tier 1 next time' },
];

const NON_NEGS = [
  ['Minimum Base Salary (absolute floor, not ideal)', 'e.g. £65,000 - below this, I do not proceed'],
  ['Maximum Commute or Remote Requirement', 'e.g. Full remote or maximum 2 days in-office per week in London'],
  ['Industries or Company Types You Will Not Work In', 'e.g. Defence, gambling, companies with no salary transparency in adverts'],
  ['One Culture Signal You Will Walk Away From', 'e.g. No structured performance framework, or heavy emphasis on family culture'],
  ['One Thing That Would Make You Accept a Slightly Lower Salary', 'e.g. Genuine equity stake, structured progression to Director within 2 years, 35-hour working week'],
];

export default function S3({ go }) {
  return (
    <div className="page">
      <div className="seceyebrow">Section 03</div>
      <h1 className="sectitle">Target Role & Company Mapping</h1>
      <p className="secintro">Sending your CV / Resume to every job board posting is not a strategy. It is a way to spend three months feeling busy while getting no traction. This section builds a focused, tiered target list that turns your search into a system with an end point.</p>

      <div className="blk">
        <h3>Why Volume Without Focus Fails</h3>
        <p>The average employed professional who moves roles sends 20 to 40 applications before getting an offer. Professionals who move quickly send 10 to 15 highly targeted applications to companies they have researched. The difference is specificity, not effort.</p>
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 3.1</div>
        <h3>The Tiered Company List</h3>
        <p className="exdesc">Categorise your target companies across three tiers. Be honest about which tier each belongs in.</p>
        {TIERS.map((t, i) => (
          <div key={i} style={{ marginBottom: 18 }}>
            <div style={{ background: t.bg, padding: '9px 14px', marginBottom: 7, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: 1, color: '#C9A84C' }}>{t.l}</span>
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{t.s}</span>
            </div>
            <textarea placeholder={t.ph} style={{ minHeight: 90 }} />
          </div>
        ))}
        <div className="infobox" style={{ marginBottom: 0 }}>
          <strong>Rule:</strong> Do not apply to Tier 3 companies until you have actively engaged Tier 1 and 2 for at least four weeks. Tier 3 is a fallback, not a starting point.
        </div>
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 3.2</div>
        <h3>Non-Negotiables List</h3>
        <p className="exdesc">Define your hard limits before you apply anywhere. This prevents you from accepting a role that replicates your current problems.</p>
        {NON_NEGS.map(([l, p], i) => (
          <Field key={i} label={l}>
            <input type="text" placeholder={p} />
          </Field>
        ))}
      </div>

      <div className="blk">
        <h3>Where to Find the Right Roles</h3>
        <ul>
          <li><strong>Company careers pages directly:</strong> Roles appear before aggregators, with more context about the team and hiring manager.</li>
          <li><strong>Specialist recruiters for your function:</strong> For BA and product roles in the UK: Harnham, Ecom, Spring, Lorien. For data: Harnham, Harvey Nash. Build relationships before you need them.</li>
          <li><strong>Professional Slack and Discord communities:</strong> Roles circulate before they are posted publicly. Tech London Advocates, Product UK, and BA Community UK are worth joining.</li>
          <li><strong>Second-degree LinkedIn connections:</strong> People who know people at your Tier 1 companies. The most consistently underused and highest-converting channel.</li>
          <li><strong>LinkedIn keyword alerts:</strong> Saved searches for your exact target title deliver daily notifications.</li>
        </ul>
      </div>

      <Tool3 />
      <NavButtons go={go} back="s2" backLabel="Section 02" next="s4" nextLabel="Continue to Section 04: Movement Plan" />
      <div className="pagefooter">© Esther Speaks. All rights reserved. For personal use only.</div>
    </div>
  );
}
