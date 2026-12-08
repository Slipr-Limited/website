/**
 * admin/components/Chart.jsx — BarChart for figures over days; CategoryBars for
 * counts by kind, where the names need to be readable.
 */

import React, { useState } from 'react';

const shortDay = (label) => {
  const date = new Date(label);
  return Number.isNaN(date.getTime()) ? String(label) : date.toLocaleDateString('en-NG', { day: 'numeric', month: 'short' });
};

export function BarChart({ data = [], format = (v) => String(v), label }) {
  const [hover, setHover] = useState(null);
  if (!data.length) return <p className="ad-empty">No data for this window</p>;

  const values = data.map((d) => Number(d.value) || 0);
  const max = Math.max(...values, 1);
  const peak = values.indexOf(Math.max(...values));

  return (
    <figure className="ad-chart">
      <div className="ad-chart__bars" role="img" aria-label={label} onMouseLeave={() => setHover(null)}>
        {data.map((d, i) => (
          <div key={d.label} className="ad-chart__col" onMouseEnter={() => setHover(i)} title={`${shortDay(d.label)}: ${format(values[i])}`}>
            <i style={{ height: `${(values[i] / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="ad-chart__axis">
        <span>{shortDay(data[0].label)}</span>
        <span>{shortDay(data[data.length - 1].label)}</span>
      </div>
      <figcaption className="ad-chart__caption">
        <span>{label}</span>
        <span>{hover !== null ? `${shortDay(data[hover].label)} · ${format(values[hover])}` : `Highest ${format(values[peak])} on ${shortDay(data[peak].label)}`}</span>
      </figcaption>
    </figure>
  );
}

export function CategoryBars({ data = [], format = (v) => String(v), label }) {
  if (!data.length) return <p className="ad-empty">No data for this window</p>;
  const max = Math.max(...data.map((d) => Number(d.value) || 0), 1);
  return (
    <div className="ad-hbars" role="img" aria-label={label}>
      {data.map((d) => (
        <div className="ad-hbar" key={d.label}>
          <span>{d.label}</span>
          <span><i style={{ width: `${((Number(d.value) || 0) / max) * 100}%` }} /></span>
          <b>{format(d.value)}</b>
        </div>
      ))}
    </div>
  );
}
