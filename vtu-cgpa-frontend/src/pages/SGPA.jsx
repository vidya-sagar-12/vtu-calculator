import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";
import "./sgpa.css";
import { ArrowLeft, HomeIcon, RefreshCw } from "lucide-react";
import { io } from "socket.io-client";

export default function SGPA() {

  const socket = io(import.meta.env.VITE_API_URL || "http://localhost:4000");
  const [schemes, setSchemes] = useState([]);
  const [branches, setBranches] = useState([]);
  const [semesters, setSemesters] = useState([]);

  const [subjects, setSubjects] = useState([]);

  const [schemeId, setSchemeId] = useState("");
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");

  const [marks, setMarks] = useState({});
  const [result, setResult] = useState(null);
  const [addedToCGPA, setAddedToCGPA] = useState(false);

  /* 🔹 PRINT STATES */
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [studentName, setStudentName] = useState(
    sessionStorage.getItem("studentName") || ""
  );
  const [usn, setUsn] = useState(
    sessionStorage.getItem("usn") || ""
  );

  const navigate = useNavigate();

  /* Fetch schemes */
  useEffect(() => {
    api.get("/public/schemes")
      .then(res => setSchemes(res.data))
      .catch(console.error);
  }, []);

  /* Fetch branches */
  useEffect(() => {
    if (!schemeId) return;

    api.get(`/public/branches?schemeId=${schemeId}`)
      .then(res => {
        setBranches(res.data);
        resetLowerSelections();
      })
      .catch(console.error);
  }, [schemeId]);

  /* Clear Name & USN on tab close */
  useEffect(() => {
    const clearSessionData = () => {
      sessionStorage.removeItem("studentName");
      sessionStorage.removeItem("usn");
    };

    window.addEventListener("beforeunload", clearSessionData);
    return () => {
      clearSessionData();
      window.removeEventListener("beforeunload", clearSessionData);
    };
  }, []);

  /* Fetch semesters */
  useEffect(() => {
    if (!schemeId || !branch) return;

    api.get(`/public/semesters?schemeId=${schemeId}&branch=${branch}`)
      .then(res => {
        setSemesters(res.data);
        resetSubjects();
      })
      .catch(console.error);
  }, [branch]);

  /* Fetch subjects (CORE ONLY) */
  useEffect(() => {
    if (!schemeId || !branch || !semester) return;

    api.get(`/public/subjects?schemeId=${schemeId}&branch=${branch}&semester=${semester}`)
      .then(res => {
        setSubjects(res.data.coreSubjects || []);
        setMarks({});
        setResult(null);
        setAddedToCGPA(false);
      })
      .catch(console.error);
  }, [semester]);

  const resetLowerSelections = () => {
    setBranch("");
    setSemester("");
    resetSubjects();
  };

  const resetSubjects = () => {
    setSubjects([]);
    setMarks({});
    setResult(null);
    setAddedToCGPA(false);
  };

  const handleMarksChange = (id, value) => {
    let v = Number(value);
    if (v > 100) v = 100;
    if (v < 0) v = 0;

    setMarks(prev => ({ ...prev, [id]: v }));
  };

  /* Calculate SGPA (CORE SUBJECTS ONLY) */
  const calculateSGPA = async () => {
    try {
      // 🔴 EMIT CLICK EVENT
      socket.emit("button:click");

      const payload = {
        schemeId,
        branch,
        semester: Number(semester),
        subjects: subjects.map(sub => ({
          subjectId: sub._id,
          marks: marks[sub._id] || 0
        }))
      };

      const res = await api.post("/public/calculate/sgpa", payload);
      setResult(res.data);
      setAddedToCGPA(false);
    } catch (err) {
      alert("Error calculating SGPA");
      console.error(err);
    }
  };


  /* Add to CGPA */
  const addToCGPA = async () => {
    try {
      await api.post("/public/calculate/cgpa", {
        schemeId,
        branch,
        semester: Number(semester),
        sgpa: result.sgpa,
        totalCredits: result.totalCredits
      });

      setAddedToCGPA(true);
      setTimeout(() => navigate("/cgpa"), 800);
    } catch (err) {
      alert("Failed to add to CGPA");
      console.error(err);
    }
  };

  /* Print */
  const handleFinalPrint = () => {
    if (!studentName.trim() || !usn.trim()) {
      alert("Please enter Student Name and USN");
      return;
    }

    sessionStorage.setItem("studentName", studentName);
    sessionStorage.setItem("usn", usn);

    setShowPrintModal(false);
    setTimeout(() => window.print(), 300);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-30">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Link to="/" reloadDocument>
          <HomeIcon size={18} color="#007bff" />
        </Link>

        <span>SGPA Calculator</span>

        <Link to="/sgpa" reloadDocument>
          <RefreshCw size={15} color="#007bff" />
        </Link>
      </h1>

      {/* Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <select value={schemeId} onChange={e => setSchemeId(e.target.value)} className="border px-4 py-2 rounded">
          <option value="">Select Scheme</option>
          {schemes.map(s => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>

        <select value={branch} onChange={e => setBranch(e.target.value)} className="border px-4 py-2 rounded">
          <option value="">Select Branch</option>
          {branches.map(b => (
            <option key={b._id} value={b._id}>
              {b.code} - {b.name}
            </option>
          ))}
        </select>

        <select value={semester} onChange={e => setSemester(e.target.value)} className="border px-4 py-2 rounded">
          <option value="">Select Semester</option>
          {semesters.map(s => (
            <option key={s} value={s}>Semester {s}</option>
          ))}
        </select>
      </div>

      {/* Subjects */}
      {subjects.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-[600px] w-full border mb-6">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-4 py-2">Code</th>
                  <th className="border px-4 py-2">Subject</th>
                  <th className="border px-4 py-2">Credits</th>
                  <th className="border px-4 py-2">Marks</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map(sub => (
                  <tr key={sub._id}>
                    <td className="border px-4 py-2">{sub.subjectCode}</td>
                    <td className="border px-4 py-2">{sub.subjectName}</td>
                    <td className="border px-4 py-2 text-center">{sub.credits}</td>
                    <td className="border px-4 py-2 text-center">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={marks[sub._id] ?? ""}
                        className="w-20 border rounded px-2 py-1"
                        onChange={e => handleMarksChange(sub._id, e.target.value)}
                        onKeyDown={e => ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button onClick={calculateSGPA} className="bg-blue-600 text-white px-6 py-2 rounded">
            Calculate SGPA
          </button>
        </>
      )}

      {/* RESULT + PRINT */}
      {result && (
        <>
          <div id="print-section" className="mt-6 p-8 border">
            <div className="flex items-center gap-4 mb-6">
              <img src="https://sjbit.edu.in/wp-content/uploads/2021/07/VTU-Logo-250x250-1.png" alt="VTU Logo" className="w-20 h-20" />
              <div>
                <h1 className="text-xl font-bold">Visvesvaraya Technological University</h1>
                <p className="text-sm">Belagavi, Karnataka</p>
              </div>
            </div>

            <p><strong>Name:</strong> {studentName}</p>
            <p><strong>USN:</strong> {usn}</p>
            <p><strong>Semester:</strong> {semester}</p>

            <table className="w-full border border-collapse my-4">
              <thead>
                <tr>
                  <th className="border px-3 py-2">Code</th>
                  <th className="border px-3 py-2">Subject</th>
                  <th className="border px-3 py-2">Credits</th>
                  <th className="border px-3 py-2">Marks</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map(sub => (
                  <tr key={sub._id}>
                    <td className="border px-3 py-2">{sub.subjectCode}</td>
                    <td className="border px-3 py-2">{sub.subjectName}</td>
                    <td className="border px-3 py-2 text-center">{sub.credits}</td>
                    <td className="border px-3 py-2 text-center">{marks[sub._id]}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="font-bold">SGPA: {result.sgpa}</p>
            <p>Total Credits: {result.totalCredits}</p>
          </div>

          <button onClick={() => setShowPrintModal(true)} className="mt-4 bg-gray-800 text-white px-6 py-2 rounded">
            Print / Download Result
          </button>

          <button onClick={addToCGPA} className="mt-4 ml-4 bg-green-600 text-white px-6 py-2 rounded">
            Add to CGPA
          </button>
        </>
      )}

      {/* PRINT MODAL */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* Backdrop with blur */}
          <div
            className="absolute inset-0 bg-white/30 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setShowPrintModal(false)}
          />

          {/* Modal Card */}
          <div
            className="relative bg-white p-6 rounded-xl w-96 shadow-2xl
                 transform transition-all duration-300
                 scale-100 opacity-100 animate-[modalIn_0.25s_ease-out]"
          >
            <h2 className="font-bold mb-4 text-lg">Enter Student Details</h2>

            <input
              placeholder="Student Name"
              value={studentName}
              onChange={e => setStudentName(e.target.value)}
              className="w-full border px-3 py-2 mb-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              placeholder="USN"
              value={usn}
              onChange={e => setUsn(e.target.value.toUpperCase())}
              className="w-full border px-3 py-2 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowPrintModal(false)}
                className="border px-4 py-2 rounded hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleFinalPrint}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
