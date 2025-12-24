import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { useEffect } from "react";
import api from "../api/api";
import { socket } from "../socket";
import { Plus } from "lucide-react";


export default function Home() {
  const phases = [
    "Personalized Dashboard",
    "Detailed Performance Reports",
    "Integrated Study Resources",
  ];

  const [count, setCount] = useState(0);

  // 🔹 1. Load initial count (VERY IMPORTANT)
  useEffect(() => {
    api.get("/public/stats/click-count")
      .then(res => setCount(res.data.count))
      .catch(console.error);
  }, []);

  // 🔹 2. Listen for live updates
  useEffect(() => {
    socket.on("count:update", setCount);
    return () => socket.off("count:update");
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] overflow-hidden">

      {/* 🌐 Subtle Grid Background */}


      {/* ✨ Soft Accent Glow */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-00/40 rounded-full blur-[180px]" />

      {/* ================= HERO ================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-27 text-center">
        {/* Left gradient */}
        <div className="absolute -top-64 -left-64 w-[700px] h-[700px]
                  bg-gradient-to-r from-blue-500/40 to-transparent
                  rounded-full blur-[200px]" />

        {/* Right gradient */}
        <div className="absolute -top-64 -right-64 w-[700px] h-[700px]
                  bg-gradient-to-l from-blue-500/40 to-transparent
                  rounded-full blur-[200px]" />

        <div className="relative z-10 pt-15">
          <p className="font-mono text-sm tracking-widest text-[var(--accent)] mb-3">
            VTU // ACADEMIC COMPUTATION SYSTEM
          </p>

          <motion.h1
            className="text-[1.6rem] md:text-[2.5rem] lg:text-[4.0rem]
             font-extrabold uppercase leading-[1.05]
             tracking-tight text-center"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.25,
                },
              },
            }}
          >
            <motion.span
              className="block"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: "easeOut" },
                },
              }}
            >
              Of the <span className="text-blue-500">Students</span>
            </motion.span>

            <motion.span
              className="block"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: "easeOut" },
                },
              }}
            >
              By <span className="text-blue-500">the</span> Students
            </motion.span>

            <motion.span
              className="block"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: "easeOut" },
                },
              }}
            >
              <span className="text-blue-500">For</span> the Students
            </motion.span>
          </motion.h1>


          <p className="mt-6 text-lg md:text-xl text-gray-400 text-center mb-10">
            Engineering-Grade SGPA & CGPA Calculator for VTU Students
          </p>

          {/* Status Panel */}
          <div className="inline-block border rounded-xl p-4 font-mono text-[0.85rem] md:text-[0.95rem] lg:text-[1.0rem] mb-10 glass">
            <div>STATUS: <span className="text-green-500">ONLINE</span></div>
            <div>LATENCY: 0.02s</div>
            <div>VERSION: v2.1.0</div>
          </div>

          {/* CTA */}
          <div className="flex justify-center gap-6 text-[0.7rem] md:text-[1.0rem] lg:text-[1.0rem]">
            <Link
              to="/sgpa"
              className="px-8 py-3 rounded-xl bg-[var(--accent)] text-white
                       hover:scale-105 hover:bg-white/10 hover:text-black hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]
                       transition"
            >
              Calculate SGPA
            </Link>

            <Link
              to="/cgpa"
              className="px-8 py-3 rounded-xl bg-[var(--accent)] text-white
                       hover:bg-white/10 hover:text-black hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] transition"
            >
              Calculate CGPA
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SYSTEM BENEFITS ================= */}
      <section className="relative max-w-7xl mx-auto px-6 py-32">
        <h2 className="text-4xl font-semibold text-center mb-20">
          Why Students Prefer This Platform
        </h2>

        <div className="grid md:grid-cols-3 gap-16">
          {[
            {
              title: "No More Confusion",
              desc: "Automated calculations remove grading ambiguity.",
              gradient: "from-yellow-200/60 to-orange-300/60",
            },
            {
              title: "Comprehensive Insights",
              desc: "Understand VTU grading with clarity.",
              gradient: "from-blue-200/60 to-cyan-300/60",
            },
            {
              title: "Instant Access",
              desc: "Everything you need, instantly available.",
              gradient: "from-green-200/60 to-emerald-300/60",
            },
          ].map(item => (
            <div key={item.title} className="relative group">
              <div
                className={`absolute inset-0 rounded-[40px] blur-2xl opacity-70
                bg-gradient-to-br ${item.gradient}`}
              />
              <div className="relative glass rounded-[40px] p-10 hover:scale-[1.04] transition">
                <h3 className="text-xl font-semibold mb-4">
                  {item.title}
                </h3>
                <p className="text-[var(--muted)]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= KNOWLEDGE MODULES ================= */}
      <section className="relative py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="glass-soft rounded-[48px] p-16 relative overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-300/40 rounded-full blur-3xl" />

            <h2 className="text-3xl font-semibold mb-12">
              Understand Your Academic Journey
            </h2>

            <div className="grid md:grid-cols-3 gap-12">
              {[
                ["Track Performance", "See how grades affect SGPA & CGPA."],
                ["Grading System", "Understand VTU grade points clearly."],
                ["Stay Updated", "Be informed about norms and updates."],
              ].map(([title, desc]) => (
                <div key={title}>
                  <h3 className="text-lg font-medium mb-2">{title}</h3>
                  <p className="text-[var(--muted)]">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURE ROADMAP ================= */}
      <section className="relative max-w-6xl mx-auto px-6 py-32 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2
                        w-[900px] h-[420px]
                        bg-gradient-to-r from-blue-200/40 via-purple-200/30 to-pink-200/40
                        blur-[140px]" />

        <h2 className="relative text-4xl font-semibold text-center mb-24">
          What’s Coming Next
        </h2>

        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "65%" }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="absolute top-[270px] left-1/2 -translate-x-1/2 w-px
                     bg-gradient-to-b from-blue-400/0 via-blue-400/60 to-blue-400/0"
        />

        <div className="relative space-y-28 mt-10">
          {phases.map((title, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="relative flex justify-center"
            >
              <div className="relative glass rounded-[32px] p-8 max-w-xl w-full text-center hover:scale-[1.03] transition">
                <span className="text-sm text-[var(--muted)]">
                  Phase {i + 1}
                </span>
                <h3 className="text-xl font-semibold mt-2">
                  {title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FLOW ================= */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-32 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[900px] h-[360px]
                        bg-gradient-to-r from-blue-200/40 via-cyan-200/30 to-purple-200/40
                        blur-[140px]" />

        <h2 className="relative text-3xl font-bold text-center mb-24">
          How the System Computes
        </h2>

        <div className="relative mx-auto w-[80%]">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transformOrigin="left"
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-px bg-gradient-to-r from-blue-400/0 via-blue-400/60 to-blue-400/0"
          />

          <motion.div
            initial={{ x: "0%", opacity: 1 }}
            whileInView={{ x: "100%", opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            viewport={{ once: true }}
            className="absolute top-[-8px] left-0"
          >
            <div className="w-4 h-4 border-t-2 border-r-2 border-[var(--accent)] rotate-45" />
          </motion.div>
        </div>

        <div className="relative grid md:grid-cols-4 gap-16 text-center mt-24 cursor-pointer">
          {[
            "Select Scheme",
            "Choose Semester",
            "Enter Marks",
            "Compute Result",
          ].map((step, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="relative flex flex-col items-center"
            >
              <div className="absolute -top-8 w-3 h-3 rounded-full bg-[var(--accent)]
                              shadow-[0_0_14px_rgba(59,130,246,0.6)]" />

              <div className="glass rounded-[28px] p-6 w-full hover:scale-[1.05] transition">
                <div className="font-mono text-[var(--accent)] mb-2">
                  STEP {i + 1}
                </div>
                <div className="font-semibold">{step}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      {/* ================= STATS ================= */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-32 mt-30 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[900px] h-[380px]
                        bg-gradient-to-r from-blue-200/40 via-indigo-200/30 to-cyan-200/40
                        blur-[140px]" />

        <h2 className="relative text-3xl font-bold text-center mb-20">
          Live System Metrics
        </h2>

        <div className="relative grid md:grid-cols-3 gap-12">
          {[
            { value: count, label: "Total Calculations", showPlus: true  },
            { value: "0.02s", label: "Avg Compute Time" },
            { value: "99.98%", label: "Accuracy" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="relative flex justify-center"
            >
              <div className="absolute inset-0 rounded-[32px]
                              bg-gradient-to-br from-blue-300/30 to-cyan-300/30
                              blur-2xl opacity-70" />

              <div className="relative glass rounded-[32px] p-10 w-full text-center
                              hover:scale-[1.06] transition">
                <div className="text-4xl font-bold text-[var(--accent)] mb-3 flex items-center justify-center gap-2">
                  <span>{stat.value}</span>
                  {stat.showPlus && <Plus size={22} strokeWidth={3} />}
                </div>
                <div className="text-[var(--muted)] font-medium">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      {/* ================= FAQ ================= */}
      <section className="relative max-w-5xl mx-auto px-6 py-32 mt-30 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2
                        w-[800px] h-[420px]
                        bg-gradient-to-r from-blue-200/40 via-cyan-200/30 to-purple-200/40
                        blur-[140px]" />

        <h2 className="relative text-4xl font-semibold text-center mb-16">
          Questions, Answered
        </h2>

        <div className="relative glass rounded-[48px] divide-y">
  {[
    {
      q: "What is CGPA?",
      a: "CGPA (Cumulative Grade Point Average) represents your overall academic performance across all semesters. It is the weighted average of SGPA values based on credits."
    },
    {
      q: "What is SGPA?",
      a: "SGPA (Semester Grade Point Average) measures your performance in a single semester. It is calculated using the grades and credits of subjects in that semester."
    },
    {
      q: "How is CGPA calculated?",
      a: "CGPA is calculated by taking the sum of (SGPA × total credits of that semester) for all semesters and dividing it by the total credits across all semesters."
    },
    {
      q: "What is the VTU grading system?",
      a: "VTU follows a 10-point grading system where grades like O, A+, A, B+, etc. correspond to grade points from 10 to 4."
    },
    {
      q: "Do I need an account to use the calculator?",
      a: "No, you can calculate SGPA and CGPA without an account. However, creating an account allows you to save and view your calculation history."
    },
    {
      q: "Can I download results?",
      a: "Yes, once your SGPA or CGPA is calculated, you can download or print the result for future reference."
    },
    {
      q: "What if I face issues?",
      a: "If you face any issues, you can contact support through the help section or reach out via the provided contact details."
    },
    {
      q: "Is the website mobile-friendly?",
      a: "Yes, the website is fully responsive and works smoothly on mobiles, tablets, and desktops."
    },
  ].map(({ q, a }) => (
    <details key={q} className="group p-8">
      <summary className="flex justify-between text-lg font-medium cursor-pointer list-none">
        {q}
        <span className="transition-transform group-open:rotate-180">↓</span>
      </summary>
      <p className="mt-4 text-[var(--muted)] leading-relaxed">
        {a}
      </p>
    </details>
  ))}
</div>

      </section>


      {/* ================= FOOTER ================= */}
      <footer className="relative z-10 border-t border-[var(--border)] py-10 text-center text-[var(--muted)] font-mono text-sm">
        <p>Built with React • Node • VTU Accurate</p>
        <p>Designed for Engineers </p>
      </footer>
    </div>
  );
}
