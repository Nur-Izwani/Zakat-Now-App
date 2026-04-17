import React, { useState } from "react";

const CURRENT_YEAR = 2026;
const YEARS = [CURRENT_YEAR, CURRENT_YEAR + 1, CURRENT_YEAR + 2];

export default function UpdateForm({ onPreview }) {
  const [yearText, setYearText] = useState(String(CURRENT_YEAR));
  const [yearSelect, setYearSelect] = useState(String(CURRENT_YEAR));
  const [goldPrice, setGoldPrice] = useState("");

  const nisabValue = goldPrice ? (Number(goldPrice) * 85).toFixed(2) : "";

  const handleReset = () => {
    setYearText(String(CURRENT_YEAR));
    setYearSelect(String(CURRENT_YEAR));
    setGoldPrice("");
  };

  const handlePreview = () => {
    if (!goldPrice) return;

    onPreview({
      value: Number(nisabValue),
      goldPrice: Number(goldPrice).toFixed(2),
      year: yearSelect,
    });
  };

  return (
    <section className="nisab-card form-card">
      <h2>Update Information</h2>

      <div className="form-group">
        <label>
          Effective Year <span style={{ color: "#c89b3c" }}>*</span>
        </label>
        <div className="year-input-wrapper">
          <input
            type="text"
            value={yearText}
            onChange={(e) => setYearText(e.target.value)}
            placeholder="2026"
          />
          <select value={yearSelect} onChange={(e) => setYearSelect(e.target.value)}>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>
          Gold Price per Gram (RM) <span style={{ color: "#c89b3c" }}>*</span>
        </label>
        <input
          type="number"
          value={goldPrice}
          onChange={(e) => setGoldPrice(e.target.value)}
          placeholder="Example: 345.53"
          step="0.01"
        />
      </div>

      <div className="form-group">
        <label>Nisab Value</label>
        <input
          type="text"
          value={
            nisabValue
              ? `RM ${Number(nisabValue).toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`
              : ""
          }
          readOnly
          placeholder="Auto calculated"
        />
        <p className="helper-text">
          The nisab value is calculated automatically in real time based on: Gold Price × 85 grams.
        </p>
      </div>

      <div className="button-group">
        <button type="button" className="btn btn-outline" onClick={handleReset}>
          Reset
        </button>

        <button
          type="button"
          className="btn btn-dark"
          onClick={handlePreview}
          disabled={!goldPrice}
        >
          Save Update
        </button>
      </div>
    </section>
  );
}