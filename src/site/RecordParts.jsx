// The pieces of a tipster's record, shared by the home page example and the public record page.
import React from 'react';

export const Pro = () => <span className="pro">PRO</span>;

export const Curve = ({ points }) => {
  const all = [0, ...points];
  const top = Math.max(...all);
  const low = Math.min(...all);
  const x = (i) => (i / (all.length - 1)) * 390 + 5;
  const y = (v) => 94 - ((v - low) / (top - low || 1)) * 88;
  const end = all[all.length - 1];
  const color = end < 0 ? '#e74c3c' : '#00c2a8';
  return (
    <svg className="curve" viewBox="0 0 400 100" role="img" aria-label="Profit after each slip, first to latest">
      <line x1="0" x2="400" y1={y(0)} y2={y(0)} stroke="#2f3336" strokeDasharray="4 5" />
      <polyline points={all.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx={x(all.length - 1)} cy={y(end)} r="4" fill={color} />
    </svg>
  );
};

/** Newest first. */
export const Results = ({ results }) => (
  <div className="results">
    {results.map((r, i) => <span key={i} className={r === 'W' ? 'w' : 'l'} aria-label={r === 'W' ? 'Won' : 'Lost'}>{r}</span>)}
  </div>
);
