import { Home, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-[var(--text)]">

      {/* Header */}
      <h1 className="text-2xl font-bold mb-8 flex items-center gap-3">

        <Link to="/" reloadDocument className="hover:opacity-80 transition">
          <Home size={18} className="text-[var(--accent)]" />
        </Link>

        <span>Admin Dashboard</span>

        <Link to="/admin" reloadDocument className="hover:rotate-180 transition">
          <RefreshCw size={15} className="text-[var(--accent)]" />
        </Link>
      </h1>

      {/* Cards */}
      <div className="space-y-4">
        <Link
          to="/admin/schemes"
          className="block p-5 rounded-xl
                     bg-gray-200
                     hover:scale-[1.02]
                     transition"
        >
          Manage Schemes
        </Link>

        <Link
          to="/admin/branches"
          className="block  p-5 rounded-xl
                     bg-gray-200
                     hover:scale-[1.02]
                     transition"
        >
          Manage Branches
        </Link>

        <Link
          to="/admin/subjects"
          className="block p-5 rounded-xl
                     bg-gray-200
                     hover:scale-[1.02]
                     transition"
        >
          Manage Subjects
        </Link>
      </div>
    </div>
  );
}
