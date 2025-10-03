import React from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function JobCard({ job, onRemove }) {
  const navigate = useNavigate();
  const id = job.id ?? job._id;

  const handleDelete = async () => {
    if (!confirm("Delete this job?")) return;
    try {
      await api.delete(`/jobs/${id}`);
      onRemove && onRemove();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-sm flex justify-between items-start">
      <div>
        <h3 className="text-lg font-medium">{job.title}</h3>
        <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
        <div className="mt-2">
          {(job.tags || []).map((t, i) => <span key={i} className="text-xs mr-2 px-2 py-1 bg-gray-100 rounded">{t}</span>)}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Link to={`/jobs/${id}/edit`} className="text-sm px-2 py-1 border rounded">Edit</Link>
        <button onClick={handleDelete} className="text-sm px-2 py-1 border rounded text-red-600">Delete</button>
      </div>
    </div>
  );
}
