import React, { useState } from "react";
import api from "../api/api";

export default function FurniturePage() {
  const [file, setFile] = useState(null);
  const [desc, setDesc] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    if (!file) return setMsg("Attach an image.");
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("design", file);
      fd.append("name", name);
      fd.append("description", desc);

      // This expects backend endpoint POST /furniture/upload
      // If backend not ready, you'll get network error — it's optional.
      const res = await api.post("/furniture/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setMsg("Uploaded. Server says: " + (res.data.message || "OK"));
    } catch (err) {
      console.error(err);
      setMsg("Upload failed — check backend or network. (This page still works for UI.)");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-semibold mb-4">Custom Furniture — Upload Design</h2>
      <form onSubmit={onSubmit} className="bg-white p-4 rounded shadow space-y-3">
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" className="w-full border rounded px-3 py-2" />
        <textarea value={desc} onChange={(e)=>setDesc(e.target.value)} placeholder="Design description" rows={4} className="w-full border rounded px-3 py-2"></textarea>
        <input type="file" accept="image/*" onChange={(e)=>setFile(e.target.files[0])} />
        <div>
          <button className="bg-green-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? "Uploading..." : "Upload"}</button>
        </div>
        {msg && <div className="text-sm text-gray-700">{msg}</div>}
      </form>
    </div>
  );
}
