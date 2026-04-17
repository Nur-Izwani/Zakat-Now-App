import React from "react";
import { FaExclamationCircle } from "react-icons/fa";

export default function ConfirmModal({
  previewData,
  onConfirm,
  onCancel,
  onDraft,
}) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-title-row">
          <FaExclamationCircle className="modal-icon" />
          <h3>UPDATE CONFIRMATION</h3>
        </div>

        <p className="modal-desc">
          Are you sure you want to update the nisab value to RM{" "}
          {Number(previewData.value).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
          ?
        </p>

        <div className="modal-table-wrapper">
          <table className="modal-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>New Gold Price</th>
                <th>New Nisab Value</th>
                <th>Status</th>
                <th>Audit Log</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{previewData.year}</td>
                <td>RM {parseFloat(previewData.goldPrice).toFixed(2)}</td>
                <td>
                  RM{" "}
                  {Number(previewData.value).toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
                <td>
                  <span className="badge-aktif">Active</span>
                </td>
                <td>
                  <span className="badge-audit">Audit Log</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="modal-buttons">
          <button className="btn btn-gold" onClick={onConfirm}>
            Confirm
          </button>
          <button className="btn btn-outline" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn-draf" onClick={onDraft}>
            Save Draft
          </button>
        </div>
      </div>
    </div>
  );
}