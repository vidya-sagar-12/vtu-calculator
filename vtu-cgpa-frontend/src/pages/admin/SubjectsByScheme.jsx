import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../api/api";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";

const cycles = ["Physics cycle", "Chemistry cycle"]
const semesters = [3, 4, 5, 6, 7, 8];

export default function SubjectsByScheme() {
  const { schemeId } = useParams();

  const [branches, setBranches] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [semester, setSemester] = useState("");
  const [branch, setBranch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    subjectCode: "",
    subjectName: "",
    credits: "",
    isOptional: false
  });

  /* Load branches */
  useEffect(() => {
    api.get("/admin/branches").then(res => setBranches(res.data));
  }, []);

  /* Load subjects */
  const loadSubjects = async () => {
    if (!semester || !branch) return;

    const res = await api.get(
      `/admin/subjects/filter?schemeId=${schemeId}&semester=${semester}&branchId=${branch}`
    );
    setSubjects(res.data);
  };

  useEffect(() => {
    loadSubjects();
  }, [semester, branch]);

  /* Submit add/update */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      scheme: schemeId,
      semester,
      branch,
      ...form
    };

    if (editingId) {
      await api.put(`/admin/subject/${editingId}`, payload);
    } else {
      await api.post("/admin/subject", payload);
    }

    resetForm();
    loadSubjects();
  };

  /* Edit subject */
  const handleEdit = (sub) => {
    setEditingId(sub._id);
    setForm({
      subjectCode: sub.subjectCode,
      subjectName: sub.subjectName,
      credits: sub.credits,
      isOptional: sub.isOptional
    });
  };

  /* Delete subject */
  const handleDelete = async (id) => {
    if (window.confirm("Delete this subject?")) {
      await api.delete(`/admin/subject/${id}`);
      loadSubjects();
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      subjectCode: "",
      subjectName: "",
      credits: "",
      isOptional: false
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-30">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Link to="/admin/subjects" reloadDocument>
          <ArrowLeft size={25} color="#007bff" />
        </Link>
        <span>Manage Subjects</span>
      </h2>
      {/* Filters */}
      <div className="flex gap-4 mb-6 overflow-x-auto">
        <select
          className="border px-3 py-2"
          value={semester}
          onChange={e => setSemester(e.target.value)}
        >
          <option value="">Select Semester</option>
          {cycles.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
          {semesters.map(s => (
            <option key={s} value={s}>Semester {s}</option>
          ))}
        </select>

        <select
          className="border px-3 py-2"
          value={branch}
          onChange={e => setBranch(e.target.value)}
        >
          <option value="">Select Branch</option>
          {branches.map(b => (
            <option key={b._id} value={b._id}>
              {b.code} - {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* Add / Edit Form */}
      <div className="overflow-x-auto">
      {semester && branch && (
        <form onSubmit={handleSubmit} className="min-w-[600px] grid grid-cols-2 gap-3 mb-6">
          <input
            placeholder="Subject Code"
            className="border px-3 py-2"
            value={form.subjectCode}
            onChange={e => setForm({ ...form, subjectCode: e.target.value })}
            required
          />

          <input
            placeholder="Subject Name"
            className="border px-3 py-2"
            value={form.subjectName}
            onChange={e => setForm({ ...form, subjectName: e.target.value })}
            required
          />

          <input
            placeholder="Credits"
            type="number"
            className="border px-3 py-2"
            value={form.credits}
            onChange={e => setForm({ ...form, credits: e.target.value })}
            required
          />

          {/* <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isOptional}
              onChange={e => setForm({ ...form, isOptional: e.target.checked })}
            />
            Optional Subject
          </label> */}

          <div className="col-span-2 flex justify-end gap-2">
            {editingId && (
              <div className="col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-200 px-4 py-2 rounded text-sm cursor-pointer hover:opacity-80"
                >
                  Cancel Edit
                </button>
              </div>
            )}
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded
                 text-sm cursor-pointer
                 hover:opacity-90 transition-opacity"
            >
              {editingId ? "Update Subject" : "Add Subject"}
            </button>
          </div>


        </form>
      )}
      </div>

      {/* Subjects Table */}
      <div className="overflow-x-auto">
      <table className="min-w-[600px] w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">Code</th>
            <th className="border px-3 py-2">Name</th>
            <th className="border px-3 py-2">Credits</th>
            <th className="border px-3 py-2">Type</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map(sub => (
            <tr key={sub._id}>
              <td className="border px-3 py-2">{sub.subjectCode}</td>
              <td className="border px-3 py-2">{sub.subjectName}</td>
              <td className="border px-3 py-2">{sub.credits}</td>
              <td className="border px-3 py-2">
                {sub.isOptional ? "Optional" : "Core"}
              </td>
              <td className="border px-3 py-2 space-x-2">
                <div className="flex justify-evenly">
                  <button
                  onClick={() => handleEdit(sub)}
                  className="text-blue-600 cursor-pointer hover:opacity-80"
                >
                  <Edit/>
                </button>
                <button
                  onClick={() => handleDelete(sub._id)}
                  className="text-blue-600 cursor-pointer hover:opacity-80"
                >
                  <Trash2 color="#eb3038"/>
                </button>
                </div>
              </td>
            </tr>
          ))}

          {subjects.length === 0 && semester && branch && (
            <tr>
              <td colSpan="5" className="text-center py-4">
                No subjects found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}
