'use client';
import { useState } from 'react';
import { NAV } from '../lib/constants';
import NavBar from '../components/NavBar';
import MobNav from '../components/MobNav';
import Welcome from '../components/sections/Welcome';
import S1 from '../components/sections/S1';
import S2 from '../components/sections/S2';
import S3 from '../components/sections/S3';
import S4 from '../components/sections/S4';
import S5 from '../components/sections/S5';
import S6 from '../components/sections/S6';
import Terms from '../components/sections/Terms';

const PAGES = {
  welcome: Welcome,
  s1: S1,
  s2: S2,
  s3: S3,
  s4: S4,
  s5: S5,
  s6: S6,
  terms: Terms,
};

export default function Page() {
  const [sec, setSec] = useState('welcome');

  const go = (id) => {
    setSec(id);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const idx = NAV.findIndex(s => s.id === sec);
  const prog = (idx / (NAV.length - 1)) * 100;
  const PageComponent = PAGES[sec] || Welcome;

  return (
    <>
      {/* Desktop progress bar */}
      <div className="pbar">
        <div className="pbfill" style={{ width: prog + '%' }} />
      </div>

      {/* Desktop sidebar */}
      <NavBar sec={sec} go={go} />

      {/* Mobile top bar + nav */}
      <MobNav sec={sec} go={go} prog={prog} />

      {/* Main content */}
      <div className="main">
        <PageComponent go={go} />
      </div>
    </>
  );
}
