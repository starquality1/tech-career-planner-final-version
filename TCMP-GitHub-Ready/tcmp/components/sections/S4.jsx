'use client';
import NavButtons from '../NavButtons';
import Tool4 from '../tools/Tool4';

const NET_LEVELS = [
  ['Advocates — people who would actively recommend you without prompting', 'List names and companies. How will you stay visible with them over the next 60 days?'],
  ['Warm Contacts — people who know you but you have not been in contact recently', 'List names. What is the lowest-friction reconnection method? A genuine comment, a useful message, a shared resource?'],
  ['Target Connections — people at your Tier 1 and 2 companies you do not yet know', 'List names and companies. What is your outreach angle? Vague curiosity does not work. Be specific.'],
  ['Market Intelligence Sources — recruiters, community managers, sector insiders', 'List names and what they can specifically help with. Market intel is often more valuable than job leads at this stage.'],
];

const VIS_ITEMS = [
  ['Update LinkedIn Profile', 'Rewrite your headline, summary, and featured section to reflect your target positioning. Use the private recruiter-only Open to Work setting, not the visible green banner. Update your skills section with terms from your target roles.'],
  ['Weekly Content Positioning', 'Post once per week on LinkedIn about your area of expertise. Not about job searching. Practitioners who post thoughtful content attract inbound interest without applying. One specific insight or case study per week is sufficient.'],
  ['Targeted Recruiter Outreach', 'Contact 3-5 specialist recruiters with a specific message: your target title, salary floor, preferred working arrangement, and reason for considering a move. Vague messages produce vague results.'],
  ['One Visibility Opportunity in 30 Days', 'Apply for one panel, webinar, podcast, or community event in your sector in the next 30 days. Practitioners who speak get called about roles before they are advertised.'],
];

export default function S4({ go }) {
  return (
    <div className="page">
      <div className="seceyebrow">Section 04</div>
      <h1 className="sectitle">Strategic Movement Plan</h1>
      <p className="secintro">You know what you want and where you are aiming. Now you need to make the move without creating chaos in your current role, without broadcasting your plans, and without burning any bridges.</p>

      <div className="blk">
        <h3>The Core Principle: Move Quietly, Land Loudly</h3>
        <p>The most common mistake professionals make during a job search is making it visible to the wrong people. They mention it to colleagues, switch LinkedIn to Open to Work publicly, and start disengaging weeks before they have an offer. All of these weaken your position.</p>
        <p>A strategic mover is invisible to their current employer and highly visible to their target market simultaneously. Those are two different audiences and you manage them in completely different ways.</p>
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 4.1</div>
        <h3>Network Activation Map</h3>
        <p className="exdesc">Map your existing network across four levels. You need more than contacts who will put your CV / Resume forward. You need people who can provide intelligence, introductions, and advocacy.</p>
        {NET_LEVELS.map(([l, p], i) => (
          <div key={i} style={{ marginBottom: 14 }}>
            <label className="flbl">{l}</label>
            <textarea placeholder={p} style={{ minHeight: 75 }} />
          </div>
        ))}
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 4.2</div>
        <h3>Visibility Without Exposure</h3>
        <p className="exdesc">You need to be visible to hiring managers and recruiters without alerting your current employer. Here is exactly how to do that.</p>
        {VIS_ITEMS.map(([title, desc], i) => (
          <div key={i} style={{ padding: '14px 0', borderBottom: i < 3 ? '1px solid #F0EBE2' : 'none' }}>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 700, color: '#1B2A4A', marginBottom: 5 }}>{title}</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#4A5568', lineHeight: 1.7, marginBottom: 9 }}>{desc}</div>
            <label className="flbl" style={{ fontSize: 10 }}>Your specific action and deadline:</label>
            <input type="text" placeholder="What exactly will you do, and by when?" />
          </div>
        ))}
      </div>

      <div className="blk">
        <h3>Managing Interviews While Employed</h3>
        <ul>
          <li><strong>Book morning slots first:</strong> 8am or 9am before your working day begins. Most companies will accommodate this for strong candidates. If they will not, note that as a signal about their culture.</li>
          <li><strong>Use annual leave strategically:</strong> Take one day of leave for a cluster of same-day interviews. Do not take multiple separate days in quick succession.</li>
          <li><strong>Alert your references now:</strong> Warn two professional references they may be contacted in the next 60 to 90 days. Late-stage reference delays cost offers.</li>
          <li><strong>Do not resign until you have a signed offer:</strong> A verbal offer is not an offer. A written offer you have signed and returned is an offer. This rule protects you without exception.</li>
        </ul>
      </div>

      <Tool4 />
      <NavButtons go={go} back="s3" backLabel="Section 03" next="s5" nextLabel="Continue to Section 05: 90-Day System" />
      <div className="pagefooter">© Esther Speaks. All rights reserved. For personal use only.</div>
    </div>
  );
}
