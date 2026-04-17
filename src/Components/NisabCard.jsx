import React from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

function Sparkline({ data }) {
  if (!data || data.length < 2) return null;

  const w = 280;
  const h = 60;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 8) - 4;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPath = `M ${pts.split(" ").join(" L ")} L ${w},${h} L 0,${h} Z`;
  const linePath = `M ${pts.split(" ").join(" L ")}`;

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ display: "block", width: "100%", overflow: "visible" }}
    >
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c89b3c" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#c89b3c" stopOpacity="0.0" />
        </linearGradient>
      </defs>

      <path d={areaPath} fill="url(#sparkGrad)" />
      <path
        d={linePath}
        fill="none"
        stroke="#c89b3c"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function NisabCard({ data, history = [] }) {
  const graphData =
    history.length > 0
      ? [...history].reverse().map((item) => Number(item.nisabValue))
      : [Number(data.prevValue), Number(data.value)];

  const currentGold = Number(data.goldPrice);
  const previousGold = Number(data.prevValue) / 85;
  const isUp = currentGold >= previousGold;

  const changePct =
    previousGold > 0
      ? (((currentGold - previousGold) / previousGold) * 100).toFixed(1)
      : "0.0";

  return (
    <section className="nisab-card current-card">
      <h2>Current Nisab</h2>

      <div className="current-amount">
        RM{" "}
        {Number(data.value).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
        <span
          className="trend-arrow"
          style={{ color: isUp ? "#1d9e4e" : "#d64545" }}
        >
          {isUp ? <FaArrowUp /> : <FaArrowDown />}
        </span>
      </div>

      <div
        className="change-badge"
        style={{ color: isUp ? "#1d9e4e" : "#d64545" }}
      >
        {isUp ? "+" : ""}
        {changePct}% vs. previous
      </div>

      <div className="mini-chart">
        <Sparkline data={graphData} />
      </div>

      <div className="info-row">
        <span>Gold Price / Gram</span>
        <strong>RM {Number(data.goldPrice).toFixed(2)}</strong>
      </div>

      <div className="info-row">
        <span>Effective Year</span>
        <strong>{data.year}</strong>
      </div>

      <div className="info-row" style={{ borderBottom: "none" }}>
        <span>Status</span>
        <strong>
          <span className="status-dot"></span> Active
        </strong>
      </div>
    </section>
  );
}