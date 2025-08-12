import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', price: '', category: '', description: '', stock: '' });
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');

  // edit modal state
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [editFile, setEditFile] = useState(null);

  // algorithms
  const [algos, setAlgos] = useState([]);
  const [algoOutput, setAlgoOutput] = useState({});
  const API_BASE = (import.meta.env.VITE_API_BASE || 'http://localhost:5000/api').replace(/\/api$/, '');

  useEffect(() => {
    loadProducts();
    loadAlgos();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  }

  async function loadAlgos() {
    try {
      const res = await api.get('/admin/algorithms/list', { headers: { Authorization: `Bearer ${token}` } });
      setAlgos(res.data.algorithms || []);
    } catch (err) {
      console.error('Failed to load algos', err);
    }
  }

  async function createProduct(e) {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('price', form.price || 0);
      fd.append('category', form.category);
      fd.append('description', form.description);
      fd.append('stock', form.stock || 0);
      if (file) fd.append('image', file);

      const res = await api.post('/admin/products', fd, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      setMsg('Created: ' + res.data.title);
      setForm({ title: '', price: '', category: '', description: '', stock: '' });
      setFile(null);
      loadProducts();
    } catch (err) {
      console.error(err);
      setMsg('Create failed');
    }
  }

  async function deleteProduct(id) {
    if (!window.confirm('Delete product?')) return;
    try {
      await api.delete('/admin/products/' + id, { headers: { Authorization: `Bearer ${token}` } });
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  }

  function openEdit(p) {
    setEditing(p);
    setEditForm({ title: p.title, price: p.price, category: p.category, description: p.description, stock: p.stock });
    setEditFile(null);
  }

  async function submitEdit(e) {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('title', editForm.title);
      fd.append('price', editForm.price || 0);
      fd.append('category', editForm.category);
      fd.append('description', editForm.description || '');
      fd.append('stock', editForm.stock || 0);
      if (editFile) fd.append('image', editFile);

      const res = await api.put('/admin/products/' + editing._id, fd, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      setMsg('Updated: ' + res.data.title);
      setEditing(null);
      loadProducts();
    } catch (err) {
      console.error(err);
      setMsg('Update failed');
    }
  }

  async function runAlgo(name) {
    try {
      setAlgoOutput(prev => ({ ...prev, [name]: 'Running...' }));
      const res = await api.get('/admin/algorithms/run/' + name, { headers: { Authorization: `Bearer ${token}` } });
      setAlgoOutput(prev => ({ ...prev, [name]: JSON.stringify(res.data, null, 2) }));
    } catch (err) {
      console.error(err);
      setAlgoOutput(prev => ({ ...prev, [name]: 'Failed — see console' }));
    }
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="mb-6 p-4 border rounded">
        <h2 className="font-semibold mb-2">Create product</h2>
        <form onSubmit={createProduct} className="space-y-2">
          <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" className="w-full border p-2" />
          <input value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="Price" className="w-full border p-2" />
          <input value={form.category} onChange={e=>setForm({...form,category:e.target.value})} placeholder="Category" className="w-full border p-2" />
          <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description" className="w-full border p-2" />
          <input value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})} placeholder="Stock" className="w-full border p-2" />
          <input type="file" onChange={e=>setFile(e.target.files[0])} />
          <div><button className="bg-green-600 text-white px-4 py-2 rounded">Create</button></div>
        </form>
        {msg && <div className="mt-2 text-sm">{msg}</div>}
      </div>

      <div className="mb-6 p-4 border rounded">
        <h2 className="font-semibold mb-2">Products</h2>
        {loading ? <div>Loading...</div> : (
          <table className="w-full border">
            <thead><tr className="bg-gray-100"><th>Title</th><th>Price</th><th>Category</th><th>Actions</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td>{p.title}</td>
                  <td>{p.price}</td>
                  <td>{p.category}</td>
                  <td className="space-x-2">
                    <button className="bg-blue-500 text-white px-2" onClick={()=>openEdit(p)}>Edit</button>
                    <button className="bg-red-500 text-white px-2" onClick={()=>deleteProduct(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-4 rounded w-96">
            <h3 className="font-semibold mb-2">Edit product</h3>
            <form onSubmit={submitEdit} className="space-y-2">
              <input value={editForm.title} onChange={e=>setEditForm({...editForm,title:e.target.value})} className="w-full border p-2" />
              <input value={editForm.price} onChange={e=>setEditForm({...editForm,price:e.target.value})} className="w-full border p-2" />
              <input value={editForm.category} onChange={e=>setEditForm({...editForm,category:e.target.value})} className="w-full border p-2" />
              <textarea value={editForm.description} onChange={e=>setEditForm({...editForm,description:e.target.value})} className="w-full border p-2" />
              <input value={editForm.stock} onChange={e=>setEditForm({...editForm,stock:e.target.value})} className="w-full border p-2" />
              <input type="file" onChange={e=>setEditFile(e.target.files[0])} />
              <div className="flex gap-2">
                <button className="bg-green-600 text-white px-4 py-2 rounded">Save</button>
                <button type="button" className="px-4 py-2" onClick={()=>setEditing(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="mb-6 p-4 border rounded">
        <h2 className="font-semibold mb-2">Algorithms</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {algos.map(a => (
            <div key={a} className="p-3 border rounded">
              <div className="flex justify-between items-center mb-2">
                <div className="font-medium">{a}</div>
                <button className="bg-indigo-600 text-white px-2 py-1 text-sm" onClick={()=>runAlgo(a)}>Run</button>
              </div>
              <pre className="text-xs max-h-48 overflow-auto bg-gray-50 p-2">{algoOutput[a] || 'Not run yet'}</pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
