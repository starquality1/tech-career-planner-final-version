'use client';
export default function Field({ label, children }) {
  return (
    <div className="fld">
      <label className="flbl">{label}</label>
      {children}
    </div>
  );
}
