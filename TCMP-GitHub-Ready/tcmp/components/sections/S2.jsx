'use client';
import NavButtons from '../NavButtons';
import Field from '../Field';
import Tool2 from '../tools/Tool2';

const HEADLINE_FIELDS = [
  ['Your Current LinkedIn Headline', 'e.g. Business Analyst at HSBC'],
  ['Your Target Role Title', 'e.g. Senior Business Analyst / Product Analyst'],
  ['Your Strongest Value Statement', 'e.g. I bridge the gap between business strategy and technical delivery'],
  ['3 Keywords Relevant to Target Roles', 'e.g. Agile | Stakeholder Management | SQL'],
  ['Your New Headline Draft', 'Write your new headline here...'],
];

export default function S2({ go }) {
  return (
    <div className="page">
      <div className="seceyebrow">Section 02</div>
      <h1 className="sectitle">Market Value & Positioning</h1>
      <p className="secintro">The market does not pay you what you are worth. It pays you what it thinks you are worth, based on how you present yourself. This section teaches you to close that gap before you send a single application.</p>

      <div className="blk">
        <h3>The Two Perceptions Problem</h3>
        <p>There is what you know you can do, and there is what a hiring manager believes you can do based on your CV / Resume, LinkedIn profile, and conversation. In the vast majority of cases where tech professionals are underpaid, the problem is not competence. It is perception.</p>
        <p>Fixing this takes roughly two to three weeks of deliberate effort. Not doing it means carrying the same problem into every new application.</p>
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 2.1</div>
        <h3>Skills Inventory Split</h3>
        <p className="exdesc">List your skills across two columns. This shows the gap between how you are currently positioned and where you need to be for the roles you want.</p>
        <div className="twocol">
          <Field label="Skills Currently on Your CV / Resume">
            <textarea placeholder={'List everything currently on your CV / Resume:\n- Agile\n- Stakeholder Management\n- Excel\n- Process mapping'} style={{ minHeight: 130 }} />
          </Field>
          <Field label="Skills Required in Your Target Role JDs">
            <textarea placeholder={'List skills appearing in target role descriptions:\n- SQL\n- Power BI\n- BPMN\n- Azure / cloud exposure'} style={{ minHeight: 130 }} />
          </Field>
        </div>
        <div className="infobox" style={{ marginTop: 6, marginBottom: 0 }}>
          <strong>Output:</strong> The gap between columns is your targeted upskilling list and your positioning risk. Address column 2 items that appear in 3 or more job descriptions first.
        </div>
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 2.2</div>
        <h3>LinkedIn Headline Rewrite</h3>
        <p className="exdesc">Your headline should position you for where you are going, not reflect where you have been.</p>
        <div style={{ marginBottom: 14, padding: '13px 18px', background: '#F5F0E8', borderLeft: '3px solid #C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#1B2A4A', lineHeight: 1.7 }}>
          <strong>Template:</strong> [Target Role] | [Core Value You Deliver] | [2-3 Relevant Keywords]<br />
          <strong>Example:</strong> Senior Business Analyst | Translating complex business needs into technical solutions | Agile · Financial Services · Power BI
        </div>
        {HEADLINE_FIELDS.map(([l, p], i) => (
          <Field key={i} label={l}>
            <input type="text" placeholder={p} />
          </Field>
        ))}
      </div>

      <div className="blk">
        <h3>How Hiring Managers Actually Screen Candidates</h3>
        <ul>
          <li><strong>6 seconds — title scan:</strong> If your job title does not signal relevance to their role, the screen ends here.</li>
          <li><strong>30 seconds — employer and industry check:</strong> They are looking for recognisable company names and relevant sectors. If neither applies, exceptional bullet points must compensate.</li>
          <li><strong>2 minutes — most recent role bullets:</strong> Scanning for outcomes and scale, not duties. 'Responsible for' is a screening-out phrase at this stage.</li>
          <li><strong>Decision trigger — one specific, quantified achievement:</strong> Relevant to their open role. This is what gets you to interview. Everything else is just surviving the filter.</li>
        </ul>
      </div>

      <Tool2 />
      <NavButtons go={go} back="s1" backLabel="Section 01" next="s3" nextLabel="Continue to Section 03: Target Mapping" />
      <div className="pagefooter">© Esther Speaks. All rights reserved. For personal use only.</div>
    </div>
  );
}
