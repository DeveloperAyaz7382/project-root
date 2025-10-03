import React, { useEffect, useState } from "react";

export default function JobForm({ initial = {}, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    job_type: "",
    tags: "",
    ...initial,
  });

  useEffect(() => setForm(f => ({ ...f, ...initial })), [initial]);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    // Convert tags string to array if backend expects array
    const payload = { ...form, tags: typeof form.tags === "string" ? form.tags.split(",").map(t => t.trim()).filter(Boolean) : form.tags };
    onSubmit(payload);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <input required value={form.title} onChange={e => update("title", e.target.value)} placeholder="Title" className="w-full p-2 border rounded" />
      <input required value={form.company} onChange={e => update("company", e.target.value)} placeholder="Company" className="w-full p-2 border rounded" />
      <input value={form.location} onChange={e => update("location", e.target.value)} placeholder="Location" className="w-full p-2 border rounded" />
      <select value={form.job_type} onChange={e => update("job_type", e.target.value)} className="w-full p-2 border rounded">
        <option value="">Select job type</option>
        <option>Full-time</option>
        <option>Part-time</option>
        <option>Internship</option>
        <option>Contract</option>
      </select>
      <input value={Array.isArray(form.tags) ? form.tags.join(", ") : form.tags} onChange={e => update("tags", e.target.value)} placeholder="Tags (comma separated)" className="w-full p-2 border rounded" />
      <div className="flex gap-2">
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
      </div>
    </form>
  );
}
