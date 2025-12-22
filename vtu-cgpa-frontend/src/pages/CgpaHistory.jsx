import { useEffect, useState } from "react";
import api from "../api/api";
import { ArrowLeft, RefreshCw, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function CgpaHistory() {
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/history/cgpa")
      .then(res => {
        setHistory(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("You must be logged in to view CGPA history");
        setLoading(false);
      });
  }, []);

  /* Toggle single row */
  const toggleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    );
  };

  /* Select all rows */
  const toggleSelectAll = (checked) => {
    setSelected(checked ? history.map(h => h._id) : []);
  };

  /* Delete single CGPA entry */
  const deleteOne = async (id) => {
    if (!window.confirm("Delete this CGPA record?")) return;

    await api.delete(`/history/cgpa/${id}`);
    setHistory(prev => prev.filter(h => h._id !== id));
    setSelected(prev => prev.filter(x => x !== id));
  };

  /* Delete selected CGPA entries */
  const deleteSelected = async () => {
    if (selected.length === 0) {
      alert("Select at least one record");
      return;
    }

    if (!window.confirm("Delete selected CGPA records?")) return;

    await api.post("/history/cgpa/delete-multiple", { ids: selected });
    setHistory(prev => prev.filter(h => !selected.includes(h._id)));
    setSelected([]);
  };

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-30">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Link to="/profile" reloadDocument>
          <ArrowLeft size={18} color="#007bff" />
        </Link>

        <span>CGPA History</span>

        <Link to="/history/cgpa" reloadDocument>
          <RefreshCw size={15} color="#007bff" />
        </Link>
      </h1>

      {/* Bulk delete button */}
      {/* <button
        onClick={deleteSelected}
        disabled={selected.length === 0}
        className="mb-4 flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        <Trash2 size={18} />
        Delete Selected
      </button> */}
      <div className="overflow-x-auto">
      <table className="min-w-[600px] w-full border">
        <thead className="bg-gray-100">
          <tr>
            {/* <th className="border px-2 py-2 text-center">
              <input
                type="checkbox"
                checked={
                  selected.length === history.length && history.length > 0
                }
                onChange={(e) => toggleSelectAll(e.target.checked)}
              />
            </th> */}
            <th className="border px-4 py-2">CGPA</th>
            <th className="border px-4 py-2">Credits</th>
            <th className="border px-4 py-2">Date</th>
            <th className="border px-4 py-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {history.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center py-6 text-gray-500">
                No CGPA history found
              </td>
            </tr>
          ) : (
            history.map(item => (
              <tr key={item._id}>
                {/* <td className="border text-center">
                  <input
                    type="checkbox"
                    checked={selected.includes(item._id)}
                    onChange={() => toggleSelect(item._id)}
                  />
                </td> */}

                <td className="border px-4 py-2 text-center">
                  {item.cgpa}
                </td>

                <td className="border px-4 py-2 text-center">
                  {item.totalCredits}
                </td>

                <td className="border px-4 py-2 text-center">
                  {new Date(item.createdAt).toLocaleDateString()}
                </td>

                <td className="border px-4 py-2 text-center">
                  <button
                    onClick={() => deleteOne(item._id)}
                    className="text-red-600 hover:text-red-800"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}