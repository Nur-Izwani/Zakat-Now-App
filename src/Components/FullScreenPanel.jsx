import { useMemo, useState } from "react";

export default function FullScreenPanel({ title, columns, rows, onClose }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesSearch = row.some((cell) =>
        String(cell).toLowerCase().includes(searchTerm.toLowerCase())
      );

      const matchesStatus =
        selectedStatus === "All" ||
        row.some(
          (cell) =>
            String(cell).toLowerCase() === selectedStatus.toLowerCase()
        );

      return matchesSearch && matchesStatus;
    });
  }, [rows, searchTerm, selectedStatus]);

  return (
    <div className="fullscreen-panel">
      <div className="fullscreen-panel-header">
        <div className="fullscreen-title">{title}</div>
        <button className="fullscreen-close" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="fullscreen-panel-body">
        <div className="fullscreen-tools">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
            <option value="Completed">Completed</option>
            <option value="Updated">Updated</option>
          </select>
        </div>

        <div className="fullscreen-table-wrap">
          <table className="fullscreen-table">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredRows.length > 0 ? (
                filteredRows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cellIdx) => (
                      <td key={cellIdx}>{cell}</td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} style={{ textAlign: "center" }}>
                    No matching records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}