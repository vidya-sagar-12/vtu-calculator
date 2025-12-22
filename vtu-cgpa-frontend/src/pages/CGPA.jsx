import { useState, useEffect } from "react";
import api from "../api/api";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { HomeIcon, RefreshCw } from "lucide-react";
import "./sgpa.css"; // reuse SAME print css

export default function CGPA() {

  /* 🔒 Fixed 8 semesters */
  const [semesters, setSemesters] = useState(
    Array.from({ length: 8 }, (_, i) => ({
      semester: i + 1,
      sgpa: "",
      credits: ""
    }))
  );

  const [cgpa, setCgpa] = useState(null);
  const [totalCredits, setTotalCredits] = useState(0);

  /* 🔹 PRINT STATES */
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [studentName, setStudentName] = useState(
    sessionStorage.getItem("studentName") || ""
  );
  const [usn, setUsn] = useState(
    sessionStorage.getItem("usn") || ""
  );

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

  /* Handle input change */
  const handleChange = (index, field, value) => {
    let v = value;

    if (field === "sgpa") {
      v = Number(value);
      if (v > 10) v = 10;
      if (v < 0) v = 0;
    }

    if (field === "credits") {
      v = Number(value);
      if (v < 0) v = 0;
    }

    const updated = [...semesters];
    updated[index][field] = v;
    setSemesters(updated);
  };

  /* Calculate CGPA */
  const calculateCGPA = async () => {
    let totalWeightedSGPA = 0;
    let creditsSum = 0;

    semesters.forEach((sem) => {
      const sgpa = Number(sem.sgpa);
      const credits = Number(sem.credits);

      if (!isNaN(sgpa) && !isNaN(credits) && credits > 0) {
        totalWeightedSGPA += sgpa * credits;
        creditsSum += credits;
      }
    });

    if (creditsSum === 0) {
      toast.error("Please enter valid SGPA and credits");
      return;
    }

    const finalCGPA = (totalWeightedSGPA / creditsSum).toFixed(2);
    setCgpa(finalCGPA);
    setTotalCredits(creditsSum);

    try {
      await api.post("/public/calculate/cgpa", {
        cgpa: finalCGPA,
        totalCredits: creditsSum
      });

      toast.success("CGPA calculated successfully 🎉");
    } catch {
      
    }
  };

  /* PRINT */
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
    <div className="max-w-5xl mx-auto px-4 py-30">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Link to="/" reloadDocument>
          <HomeIcon size={18} color="#007bff" />
        </Link>

        <span>CGPA Calculator</span>

        <Link to="/cgpa" reloadDocument>
          <RefreshCw size={15} color="#007bff" />
        </Link>
      </h1>

      {/* INPUT TABLE */}
      <div className="overflow-x-auto">
      <table className="min-w-[600px] w-full border mb-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Semester</th>
            <th className="border px-4 py-2">SGPA (0–10)</th>
            <th className="border px-4 py-2">Credits</th>
          </tr>
        </thead>
        <tbody>
          {semesters.map((sem, index) => (
            <tr key={index}>
              <td className="border px-4 py-2 text-center">
                Semester {sem.semester}
              </td>

              <td className="border px-4 py-2 text-center">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  className="w-24 border rounded px-2 py-1 text-center"
                  value={sem.sgpa}
                  onChange={(e) =>
                    handleChange(index, "sgpa", e.target.value)
                  }
                  onKeyDown={(e) =>
                    ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()
                  }
                />
              </td>

              <td className="border px-4 py-2 text-center">
                <input
                  type="number"
                  min="0"
                  className="w-24 border rounded px-2 py-1 text-center"
                  value={sem.credits}
                  onChange={(e) =>
                    handleChange(index, "credits", e.target.value)
                  }
                  onKeyDown={(e) =>
                    ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      <button
        onClick={calculateCGPA}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        Calculate CGPA
      </button>

      {/* RESULT + PRINT */}
      {cgpa && (
        <>
          <div id="print-section" className="mt-6 p-8 border">
            {/* VTU HEADER */}
            <div className="flex items-center gap-4 mb-6">
              <img src="https://sjbit.edu.in/wp-content/uploads/2021/07/VTU-Logo-250x250-1.png" alt="VTU Logo" className="w-20 h-20" />
              <div>
                <h1 className="text-xl font-bold">
                  Visvesvaraya Technological University
                </h1>
                <p className="text-sm">Belagavi, Karnataka</p>
              </div>
            </div>

            <p><strong>Name:</strong> {studentName}</p>
            <p><strong>USN:</strong> {usn}</p>

            {/* SEMESTER TABLE */}
            <table className="w-full border border-collapse my-4">
              <thead>
                <tr>
                  <th className="border px-3 py-2">Semester</th>
                  <th className="border px-3 py-2">SGPA</th>
                  <th className="border px-3 py-2">Credits</th>
                </tr>
              </thead>
              <tbody>
                {semesters
                  .filter(s => s.sgpa && s.credits)
                  .map((sem, idx) => (
                    <tr key={idx}>
                      <td className="border px-3 py-2 text-center">
                        {sem.semester}
                      </td>
                      <td className="border px-3 py-2 text-center">
                        {sem.sgpa}
                      </td>
                      <td className="border px-3 py-2 text-center">
                        {sem.credits}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>

            <p className="font-bold">Final CGPA: {cgpa}</p>
            <p>Total Credits: {totalCredits}</p>
          </div>

          <button
            onClick={() => setShowPrintModal(true)}
            className="mt-4 bg-gray-800 text-white px-6 py-2 rounded"
          >
            Print / Download Result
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
        className="w-full border px-3 py-2 mb-3 rounded
                   focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        placeholder="USN"
        value={usn}
        onChange={e => setUsn(e.target.value.toUpperCase())}
        className="w-full border px-3 py-2 mb-4 rounded
                   focus:outline-none focus:ring-2 focus:ring-blue-400"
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
          className="bg-blue-600 text-white px-4 py-2 rounded
                     hover:bg-blue-700 transition"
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
