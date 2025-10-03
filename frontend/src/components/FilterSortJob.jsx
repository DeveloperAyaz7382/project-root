import React from "react";

export default function FilterSortJob({ filters, onChange }) {
  const update = (k, v) => onChange({ ...filters, [k]: v });

  return (
    <div className="bg-white p-4 rounded shadow-sm flex gap-3">
      <input value={filters.q || ""} onChange={e => update("q", e.target.value)} placeholder="Search title or company" className="flex-1 p-2 border rounded" />
      <select value={filters.type || "all"} onChange={e => update("type", e.target.value)} className="p-2 border rounded">
        <option value="all">All</option>
        <option>Full-time</option>
        <option>Part-time</option>
        <option>Internship</option>
        <option>Contract</option>
      </select>
      <input value={filters.location || ""} onChange={e => update("location", e.target.value)} placeholder="Location" className="p-2 border rounded" />
    </div>
  );
}
