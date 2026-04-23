'use client';
export default function Sec({ label, children }) {
  return (
    <div className="srformsec">
      <div className="srformseclbl">{label}</div>
      <div className="srformsecbody">{children}</div>
    </div>
  );
}
