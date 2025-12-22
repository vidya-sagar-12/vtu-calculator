import { useEffect, useState } from "react";
import api from "../../api/api";
import { Link } from "react-router-dom";
import { ArrowLeft, Delete, DeleteIcon, Edit, Trash2 } from "lucide-react";

export default function Branches() {
  const [branches, setBranches] = useState([]);
  const [form, setForm] = useState({ name: "", code: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchBranches = async () => {
    const res = await api.get("/admin/branches");
    setBranches(res.data);
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.put(`/admin/branch/${editingId}`, form);
    } else {
      await api.post("/admin/branch", form);
    }

    setForm({ name: "", code: "" });
    setEditingId(null);
    fetchBranches();
  };

  const handleEdit = (branch) => {
    setEditingId(branch._id);
    setForm({ name: branch.name, code: branch.code });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this branch?")) {
      await api.delete(`/admin/branch/${id}`);
      fetchBranches();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-30">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Link to="/admin" reloadDocument>
          <ArrowLeft size={25} color="#007bff" />
        </Link>
        <span>Manage Branches</span>
      </h2>
      {/* Form */}
      <div className="overflow-x-auto">
      <form onSubmit={handleSubmit} className="min-w-[400px] flex gap-3 mb-6">
        <input
          className="border px-3 py-2 flex-1"
          placeholder="Branch Name (e.g. Computer Science)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="border px-3 py-2 w-32"
          placeholder="Code (CSE)"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
          required
        />
        <button className="bg-blue-600 text-white px-4 py-2 cursor-pointer hover:opacity-80 transition-opacity">
          {editingId ? "Update" : "Add"}
        </button>
      </form>
      </div>

      {/* List */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">Branch</th>
            <th className="border px-3 py-2">Code</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {branches.map((b) => (
            <tr key={b._id}>
              <td className="border px-3 py-2">{b.name}</td>
              <td className="border px-3 py-2">{b.code}</td>
              <td className="border px-3 py-2">
                <div className="flex justify-evenly">
                  <button
                    onClick={() => handleEdit(b)}
                    className="text-blue-600 cursor-pointer hover:opacity-80"
                  >
                    <Edit/>
                  </button>

                  <button
                    onClick={() => handleDelete(b._id)}
                    className="text-red-600 cursor-pointer hover:opacity-80"
                  >
                    <Trash2/>
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {branches.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center py-4">
                No branches added yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
