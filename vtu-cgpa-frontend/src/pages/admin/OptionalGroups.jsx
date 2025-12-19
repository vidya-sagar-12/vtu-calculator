import { useEffect, useState } from "react";
import api from "../../api/api";

export default function OptionalGroups() {
  const [groups, setGroups] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [branches, setBranches] = useState([]);


  const [form, setForm] = useState({
    groupCode: "",
    groupName: "",
    scheme: "",
    branch: "",
    semester: ""
  });

  const fetchData = async () => {
    const g = await api.get("/admin/optional-groups");
    const s = await api.get("/admin/schemes");
    setGroups(g.data);
    setSchemes(s.data);
    setBranches((await api.get("/admin/branches")).data);

  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.put(`/admin/optional-group/${editingId}`, form);
    } else {
      await api.post("/admin/optional-group", form);
    }

    resetForm();
    fetchData();
  };

  const handleEdit = (group) => {
    setEditingId(group._id);
    setForm({
      groupCode: group.groupCode,
      groupName: group.groupName,
      scheme: group.scheme._id || group.scheme,
      branch: group.branch,
      semester: group.semester
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this optional group?")) {
      await api.delete(`/admin/optional-group/${id}`);
      fetchData();
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      groupCode: "",
      groupName: "",
      scheme: "",
      branch: "",
      semester: ""
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-xl font-bold mb-4">Optional Groups</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3 mb-6">
        <input
          placeholder="Group Code"
          className="border px-3 py-2"
          value={form.groupCode}
          onChange={(e) => setForm({ ...form, groupCode: e.target.value })}
        />

        <input
          placeholder="Group Name"
          className="border px-3 py-2"
          value={form.groupName}
          onChange={(e) => setForm({ ...form, groupName: e.target.value })}
        />

        <select
          className="border px-3 py-2"
          value={form.scheme}
          onChange={(e) => setForm({ ...form, scheme: e.target.value })}
        >
          <option value="">Select Scheme</option>
          {schemes.map(s => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          className="border px-3 py-2"
          value={form.branch}
          onChange={e => setForm({ ...form, branch: e.target.value })}
          required
        >
          <option value="">Select Branch</option>
          {branches.map(b => (
            <option key={b._id} value={b._id}>
              {b.code} - {b.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Semester"
          type="number"
          className="border px-3 py-2"
          value={form.semester}
          onChange={(e) => setForm({ ...form, semester: e.target.value })}
        />

        <button className="bg-blue-600 text-white px-4 col-span-2">
          {editingId ? "Update Group" : "Add Group"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            className="bg-gray-200 col-span-2 px-4 py-2"
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* List */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">Code</th>
            <th className="border px-3 py-2">Name</th>
            <th className="border px-3 py-2">Branch</th>
            <th className="border px-3 py-2">Semester</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {groups.map(g => (
            <tr key={g._id}>
              <td className="border px-3 py-2">{g.groupCode}</td>
              <td className="border px-3 py-2">{g.groupName}</td>
              <td className="border px-3 py-2">
                {g.branch?.code} - {g.branch?.name}
              </td>
              <td className="border px-3 py-2">{g.semester}</td>
              <td className="border px-3 py-2 space-x-2">
                <button onClick={() => handleEdit(g)} className="text-blue-600">
                  Edit
                </button>
                <button onClick={() => handleDelete(g._id)} className="text-red-600">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
