'use client';
import { useState } from 'react';
import { NAV } from '../lib/constants';

export default function MobNav({ sec, go, prog }) {
  const [open, setOpen] = useState(false);
  const cur = NAV.find(s => s.id === sec);
  const curLabel = cur ? (cur.num ? cur.num + ' ' + cur.label : cur.label) : 'Overview';
  const close = () => setOpen(false);
  const nav = (id) => { go(id); close(); };

  return (
    <>
      <div className="mobtop">
        <div className="mobtop-brand">Esther Speaks</div>
        <div className="mobtop-right">
          <span className="mobtop-sec">{curLabel}</span>
          <button className="hambtn" aria-label="Open navigation" onClick={() => setOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className="mobbpb">
        <div className="mobbpbf" style={{ width: prog + '%' }} />
      </div>
      <div className={`mobovl${open ? ' open' : ''}`} onClick={close} />
      <div className={`mobmenu${open ? ' open' : ''}`}>
        <div className="mobmenu-head">
          <div className="mobmenu-title">Sections</div>
          <button className="mobclose" aria-label="Close menu" onClick={close}>×</button>
        </div>
        <div className="mobmenu-sub">Jump to any section</div>
        {NAV.map((s, i) => (
          <div key={s.id}>
            {(i === 1 || i === NAV.length - 1) && (
              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '4px 0' }} />
            )}
            <div
              className={`mob-ni${sec === s.id ? ' on' : ''}`}
              onClick={() => nav(s.id)}
            >
              {s.num
                ? <span className="mob-nnum">{s.num}</span>
                : <span style={{ minWidth: 20 }} />}
              <span>{s.label}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
