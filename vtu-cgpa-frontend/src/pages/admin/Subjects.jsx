import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/api";
import { ArrowLeft } from "lucide-react";

export default function Subjects() {
  const [schemes, setSchemes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/admin/schemes").then(res => setSchemes(res.data));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-30">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Link to="/admin" reloadDocument>
          <ArrowLeft size={25} color="#007bff" />
        </Link>
        <span>Manage Subjects</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {schemes.map(s => (
          <div
            key={s._id}
            onClick={() => navigate(`/admin/subjects/${s._id}`)}
            className="cursor-pointer border p-4 rounded hover:bg-gray-100"
          >
            <h3 className="font-semibold">{s.name}</h3>
            <p className="text-sm text-gray-600">Year: {s.year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
