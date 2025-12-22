import { useEffect, useState } from "react";
import api from "../../api/api";
import { ArrowLeft, Edit, Pen, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Schemes() {
  const [schemes, setSchemes] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    year: "",
    type: "engineering"
  });

  const fetchSchemes = async () => {
    const res = await api.get("/admin/schemes");
    setSchemes(res.data);
  };

  useEffect(() => {
    fetchSchemes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      // UPDATE
      await api.put(`/admin/scheme/${editingId}`, form);
    } else {
      // ADD
      await api.post("/admin/scheme", form);
    }

    setForm({ name: "", year: "", type: "engineering" });
    setEditingId(null);
    fetchSchemes();
  };

  const handleEdit = (scheme) => {
    setEditingId(scheme._id);
    setForm({
      name: scheme.name,
      year: scheme.year,
      type: scheme.type
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this scheme?")) {
      await api.delete(`/admin/scheme/${id}`);
      fetchSchemes();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-30">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Link to="/admin" reloadDocument>
          <ArrowLeft size={25} color="#007bff" />
        </Link>
        <span>Manage Schemes</span>
      </h2>
      {/* Form */}
      <div className="overflow-x-auto">
      <form onSubmit={handleSubmit} className="min-w-[400px] flex gap-3 mb-6">
        <input
          placeholder="Scheme Name"
          className="border px-3 py-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          placeholder="Year"
          type="number"
          className="border px-3 py-2"
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          required
        />

        <button className="bg-blue-600 text-white px-4 py-2 cursor-pointer hover:opacity-80 transition-opacity">
          {editingId ? "Update" : "Add"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({ name: "", year: "", type: "engineering" });
            }}
            className="bg-gray-200 px-4"
          >
            Cancel
          </button>
        )}
      </form>
      </div>

      {/* List */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">Name</th>
            <th className="border px-3 py-2">Year</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {schemes.map((s) => (
            <tr key={s._id}>
              <td className="border px-3 py-2">{s.name}</td>
              <td className="border px-3 py-2">{s.year}</td>
              <td className="border px-3 py-2">
                <div className="flex justify-evenly">
                  <button
                    onClick={() => handleEdit(s)}
                    className="text-blue-600 cursor-pointer hover:opacity-80"
                  >
                   <Edit/>
                  </button>

                  <button
                    onClick={() => handleDelete(s._id)}
                    className="text-red-600 cursor-pointer hover:opacity-80"
                  >
                    <Trash2/> 
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
