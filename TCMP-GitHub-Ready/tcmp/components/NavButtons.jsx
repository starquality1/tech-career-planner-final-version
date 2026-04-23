'use client';
export default function NavButtons({ go, back, backLabel, next, nextLabel }) {
  return (
    <div className="btnrow">
      {back ? (
        <button className="btnback" onClick={() => go(back)}>
          ← {backLabel || 'Back'}
        </button>
      ) : (
        <div />
      )}
      {next && (
        <button className="btnnext" onClick={() => go(next)}>
          {nextLabel || 'Continue'}
        </button>
      )}
    </div>
  );
}
