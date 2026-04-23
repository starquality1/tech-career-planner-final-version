'use client';
import { NAV } from '../lib/constants';

export default function NavBar({ sec, go }) {
  return (
    <div className="sb">
      <div className="sbb">
        <div className="sbname">Esther Speaks</div>
        <div className="sbsub">Tech Career Move Planner</div>
      </div>
      {NAV.map((s, i) => (
        <div key={s.id}>
          {(i === 1 || i === NAV.length - 1) && <div className="ndiv" />}
          <div
            className={`ni${sec === s.id ? ' on' : ''}`}
            onClick={() => go(s.id)}
          >
            {s.num && <span className="nnum">{s.num}</span>}
            <span>{s.label}</span>
          </div>
        </div>
      ))}
      <div className="sbfoot">© Esther Speaks</div>
    </div>
  );
}
