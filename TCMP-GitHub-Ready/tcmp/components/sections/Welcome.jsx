'use client';
import NavButtons from '../NavButtons';

const SECS = [
  ['01', 'Current Position Audit', 'Diagnose why you are stuck and quantify the gap between your current role and your actual market position'],
  ['02', 'Market Value & Positioning', 'Understand what the market will pay you and why the perception gap is costing you money'],
  ['03', 'Target Role & Company Mapping', 'Build a specific, tiered shortlist of roles and companies with clear criteria for each'],
  ['04', 'Strategic Movement Plan', 'Reposition your CV / Resume and activate your network without broadcasting your plans or burning bridges'],
  ['05', '90-Day Execution System', 'A structured weekly plan with milestones, tracking metrics, and a built-in accountability system'],
];

export default function Welcome({ go }) {
  return (
    <div className="page">
      <div className="hero">
        <div className="ew">Esther Speaks</div>
        <h1 className="htitle">
          Tech Career Move Planner:{' '}
          <span className="hitalic">Strategic Guide to Landing a Bigger Role at a Better Company</span>
        </h1>
        <p className="hsub">
          A five-part career repositioning system for tech professionals who are done waiting and ready to make a deliberate, well-prepared move into a better role, at a better company, for better pay.
        </p>
        <div className="stats">
          <div><div className="statnum">5</div><div className="statlbl">Core Sections</div></div>
          <div><div className="statnum">5</div><div className="statlbl">Built-in Tools</div></div>
          <div><div className="statnum">90</div><div className="statlbl">Day Execution Plan</div></div>
          <div><div className="statnum">12+</div><div className="statlbl">Exercises</div></div>
        </div>
      </div>

      <div className="blk">
        <h3>Who This Is For</h3>
        <p>You are already in tech or a tech-adjacent role. You are not switching careers. You want a strategic move into a better role, at a company that will value you properly, for a salary that reflects your experience.</p>
        <p>You are done sending generic applications. You want a system that produces results within a defined timeframe. That is what this product is.</p>
      </div>

      <div className="infobox" style={{ marginBottom: 26 }}>
        <strong>How to use this product:</strong> Work through the five sections in order. Each one builds on the last. Use the tools inside each section to generate outputs you can act on immediately. You can also jump to any section using the navigation sidebar or menu.
      </div>

      <div className="blk">
        <h3>The Five Sections</h3>
        {SECS.map(([num, title, desc]) => (
          <div key={num} style={{ display: 'flex', gap: 16, padding: '13px 0', borderBottom: '1px solid #EDE8DC', alignItems: 'flex-start' }}>
            <div style={{ minWidth: 30, height: 30, background: '#1B2A4A', color: '#C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans, sans-serif', fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{num}</div>
            <div>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: 15, color: '#1B2A4A', marginBottom: 2 }}>{title}</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#718096', lineHeight: 1.6 }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>

      <button className="btnnext" onClick={() => go('s1')}>Begin: Section 01 — Position Audit</button>
      <div className="pagefooter">© Esther Speaks. All rights reserved. For personal use only.</div>
    </div>
  );
}
