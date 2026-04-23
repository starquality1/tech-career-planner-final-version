'use client';
export default function ResultBox({ label, text }) {
  return (
    <div className="resultbox">
      <div className="resultlbl">{label}</div>
      <pre>{text}</pre>
    </div>
  );
}
