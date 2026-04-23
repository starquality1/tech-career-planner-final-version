'use client';
import NavButtons from '../NavButtons';
import Tool5 from '../tools/Tool5';

const PHASES = [
  { ph: 'Month 1', l: 'FOUNDATION', c: '#C9A84C', f: 'Positioning, preparation, and first-degree network activation', ws: ['Complete all 5 sections and save all tool outputs', 'Update LinkedIn headline, summary, and featured section', 'Contact 5 first-degree network connections with specific, genuine messages', 'Finalise your tiered company shortlist and set up LinkedIn job alerts'] },
  { ph: 'Month 2', l: 'ACTIVATION', c: '#A88A3A', f: 'Active applications, recruiter conversations, and first interviews', ws: ['Submit 3-5 tailored applications per week to shortlisted roles', 'Engage 2-3 specialist recruiters with specific criteria', 'Conduct at least 2 informational conversations at target companies', 'Complete at least one practice interview — recorded, peer, or coached'] },
  { ph: 'Month 3', l: 'EXECUTION', c: '#8A6E2E', f: 'Final interviews, offers, and negotiation to close', ws: ['Manage active interview pipelines across Tier 1 and 2 companies', 'Negotiate every offer strategically — never accept on the day', 'Evaluate all offers against your Section 3 non-negotiables', 'Sign the written offer and plan your notice period professionally'] },
];

const TRACK_ROWS = [
  ['Applications submitted', '3-5 per week', 'Positioning work is incomplete or you are being too selective'],
  ['Responses or interview invitations', '1+ per week by Month 2', 'Your CV / Resume is not passing the initial screen — revisit Tool 04'],
  ['Network contacts made', '2-3 per week', 'You are relying solely on applications — activate the warm channel'],
  ['Recruiter conversations', '1 per week', 'You are not using the fastest channel to market'],
  ['Offers in pipeline', 'Build to 1-2 by Month 3', 'You are not reaching final rounds — review interview performance, not volume'],
];

const AVAIL_FIELDS = [
  ['How many hours per week can you realistically commit to your move?', 'e.g. 5 hours: 1 hour per weekday morning before 9am, or 2.5 hours on Saturday and Sunday morning'],
  ['What is your hard deadline for being in a new role?', 'e.g. My fixed-term contract ends in September and I need to be employed by then'],
  ['What is the single most likely thing to derail your search?', 'e.g. Low energy after full working days, perfectionism on the CV / Resume, avoiding calls with recruiters'],
  ['What will you do when that thing happens?', 'e.g. Pre-scheduled Saturday 8-10am as a protected slot I cannot cancel, so there is always a fallback'],
];

export default function S5({ go }) {
  return (
    <div className="page">
      <div className="seceyebrow">Section 05</div>
      <h1 className="sectitle">90-Day Execution System</h1>
      <p className="secintro">Everything in this product means nothing if you do not execute. This section converts your strategy into a structured weekly system with clear phases, milestones, and a tracking framework that tells you exactly when something is not working.</p>

      <div className="excard">
        <div className="exlabel">Exercise 5.1</div>
        <h3>Capacity and Commitment Audit</h3>
        <p className="exdesc">Be realistic about your capacity before you set your targets. An overambitious plan that collapses in Week 3 is worse than a conservative plan you actually execute.</p>
        {AVAIL_FIELDS.map(([l, p], i) => (
          <div key={i} style={{ marginBottom: 14 }}>
            <label className="flbl">{l}</label>
            <textarea placeholder={p} style={{ minHeight: 60 }} />
          </div>
        ))}
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 5.2</div>
        <h3>The Three-Phase Execution Framework</h3>
        <p className="exdesc">Your 90 days are structured across three phases. Each has a distinct focus and a measurable milestone. Use Tool 05 below to generate your personalised week-by-week version.</p>
        {PHASES.map((ph, idx) => (
          <div key={idx} style={{ marginBottom: 26 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 9 }}>
              <span className="phasepill" style={{ background: ph.c }}>{ph.l}</span>
              <span style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: '#1B2A4A' }}>{ph.ph}</span>
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#718096', marginBottom: 10 }}>{ph.f}</div>
            {ph.ws.map((w, i) => (
              <div key={i} className="weekrow">
                <div className="weeknum">W{i + 1}</div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#2D3748', lineHeight: 1.6 }}>{w}</div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="excard">
        <div className="exlabel">Exercise 5.3</div>
        <h3>Weekly Tracking System</h3>
        <p className="exdesc">Review these five numbers every Sunday evening. A number that does not move for two weeks in a row tells you exactly where your process is breaking down.</p>
        <table className="tracktable" style={{ marginTop: 8 }}>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Weekly Target</th>
              <th>What Low Numbers Indicate</th>
            </tr>
          </thead>
          <tbody>
            {TRACK_ROWS.map(([m, t, w], i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600, color: '#1B2A4A' }}>{m}</td>
                <td style={{ color: '#C9A84C', fontWeight: 600 }}>{t}</td>
                <td style={{ color: '#718096', fontSize: 12 }}>{w}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="infobox">
        <strong>The most important operating rule:</strong> Review your numbers every Sunday. Do not wait until Month 2 to discover Month 1 produced nothing. Weekly tracking makes weekly corrections possible. That is the entire point.
      </div>

      <Tool5 />

      <NavButtons go={go} back="s4" backLabel="Section 04" next="s6" nextLabel="Generate Your Strategy Report" />

      <div className="ctablock">
        <div className="ctaeyebrow">What Comes Next</div>
        <h3 className="ctatitle">Your move starts now, not when you feel ready.</h3>
        <p className="ctapara">You have everything you need in this product. The market value analysis, the tiered target list, the repositioned CV / Resume language, and the 90-day plan. The strategy is done. What remains is execution.</p>
        <p className="ctapara">Most people who purchase products like this read them thoroughly and take no action. The people who successfully move roles start Week 1 activities within 48 hours of completing the final section. That is not a coincidence.</p>
        <div style={{ marginTop: 28, paddingTop: 24, borderTop: '1px solid rgba(201,168,76,0.25)' }}>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(201,168,76,0.7)', marginBottom: 16 }}>Recommended Next Steps</div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 15, color: 'white', marginBottom: 4 }}>Step 1: Build your CV / Resume</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, marginBottom: 8 }}>Your CV / Resume bullets are repositioned. Now build the full document that gets you through the door.</div>
            <a href="https://estherspeaksofficial.com/product/tech-cv-for-career-change/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.35)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600, padding: '9px 18px', textDecoration: 'none', letterSpacing: 0.5, borderRadius: 2, transition: 'all 0.2s' }}>The Tech CV / Resume Decoder →</a>
          </div>
          <div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 15, color: 'white', marginBottom: 4 }}>Step 2: Prepare for interviews</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, marginBottom: 8 }}>Applications are moving. Make sure your interview answers are as strong as your CV / Resume.</div>
            <a href="https://estherspeaksofficial.com/product/tech-interview-answers-star-method/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.35)', color: '#C9A84C', fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600, padding: '9px 18px', textDecoration: 'none', letterSpacing: 0.5, borderRadius: 2, transition: 'all 0.2s' }}>Tech Interview Answer Scripts →</a>
          </div>
        </div>
        <div className="ctalink">estherspeaksofficial.com</div>
      </div>

      <div className="pagefooter">© Esther Speaks. All rights reserved. For personal use only.</div>
    </div>
  );
}
