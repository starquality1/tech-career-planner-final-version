'use client';
import NavButtons from '../NavButtons';
import StrategyReport from '../tools/StrategyReport';

export default function S6({ go }) {
  return (
    <div className="page">
      <div className="seceyebrow">Section 06</div>
      <h1 className="sectitle">Your Tech Career Move Strategy Report</h1>
      <p className="secintro">This is the synthesis step. Enter your key outputs from Tools 01-05 and your non-negotiables from Section 3. The generator will integrate everything into one clear, decisive strategy that tells you exactly what to do next.</p>

      <div className="blk">
        <h3>Why This Section Exists</h3>
        <p>The five tools in this product each produce a specific output. A positioning level. A JD analysis. A role direction. Repositioned CV bullets. A 90-day plan. What they do not do on their own is synthesise those outputs into a single coherent strategy.</p>
        <p>That is what this section does. It identifies your biggest constraint, your strongest advantage, resolves any contradictions between your tool outputs, and produces one clear direction. Not options. A decision.</p>
      </div>

      <div className="infobox">
        <strong>Before you start:</strong> Have your Tool 01-05 outputs available. You do not need to paste the full text. You only need the key findings from each: your positioning level, the skills identified, your top priority, the CV issues flagged, and your timeline.
      </div>

      <StrategyReport />

      <NavButtons go={go} back="s5" backLabel="Section 05" next="terms" nextLabel="Terms & Usage" />
      <div className="pagefooter">© Esther Speaks. All rights reserved. For personal use only.</div>
    </div>
  );
}
