import React, { useState, useEffect, useRef } from "react";
import {
  Github, Linkedin, Mail, ArrowUpRight, Terminal, BarChart3,
  Database, Layers, ChevronRight, Sparkles
} from "lucide-react";
import {
  AreaChart, Area, XAxis, ResponsiveContainer, Tooltip
} from "recharts";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const revenueTrend = [
  { m: "Dec", v: 24 }, { m: "Jan", v: 19 }, { m: "Feb", v: 21 },
  { m: "Mar", v: 26 }, { m: "Apr", v: 23 }, { m: "May", v: 28 },
  { m: "Jun", v: 25 }, { m: "Jul", v: 30 }, { m: "Aug", v: 34 },
  { m: "Sep", v: 38 }, { m: "Oct", v: 44 }, { m: "Nov", v: 52 },
];

const dataProjects = [
  {
    tag: "01 · EDA & Cleaning",
    title: "Retail Data Integrity Pipeline",
    blurb:
      "Diagnosed and resolved abnormalities across 540K+ raw retail transactions — cancellations, negative values, missing IDs — then applied IQR outlier filtering and systematic lookup-based imputation.",
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    metric: "540K+",
    metricLabel: "rows cleaned",
  },
  {
    tag: "02 · Segmentation",
    title: "Customer RFM & Cohort Dashboard",
    blurb:
      "Built Recency-Frequency-Monetary scoring to split customers into 6 behavioral segments, mapped monthly cohort retention, and exported BI-ready structures for Tableau / Power BI.",
    stack: ["Python", "RFM", "Cohort Analysis", "Power BI"],
    metric: "6",
    metricLabel: "segments modeled",
  },
  {
    tag: "03 · Inference & Forecasting",
    title: "Hypothesis Testing & Demand Forecaster",
    blurb:
      "Ran Welch's t-test, ANOVA, and Chi-Square validations on market behavior, then built a SARIMA model forecasting 30-day demand with 95% confidence intervals.",
    stack: ["SciPy", "Statsmodels", "SARIMA", "Hypothesis Testing"],
    metric: "±95%",
    metricLabel: "CI forecast band",
  },
];

const dataSkills = [
  "Python", "Pandas / NumPy", "Statistical Testing", "SARIMA / Time Series",
  "SQL", "Tableau", "Power BI", "Excel",
];
const devSkills = [
  "JavaScript", "React", "Node.js", "Express",
  "REST APIs", "MongoDB / SQL", "Git", "HTML / CSS",
];

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShown(true),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ children, delay = 0 }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        transform: shown ? "translateY(0)" : "translateY(18px)",
        opacity: shown ? 1 : 0,
        transition: `all 0.7s cubic-bezier(.2,.7,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span
        className="text-xs tracking-[0.25em] uppercase"
        style={{ color: "#4FB8A6", fontFamily: "'IBM Plex Mono', monospace" }}
      >
        {children}
      </span>
      <span className="h-px flex-1" style={{ background: "#2A3E3D" }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Signature element: chart-to-bracket mark                          */
/* ------------------------------------------------------------------ */

function SignatureMark() {
  return (
    <svg viewBox="0 0 240 60" className="w-40 sm:w-56" style={{ overflow: "visible" }}>
      <text x="0" y="42" fontSize="46" fontFamily="'IBM Plex Mono', monospace" fill="#D4A24E">{"{"}</text>
      <g transform="translate(58,10)">
        <polyline
          points="0,42 20,28 40,34 60,14 80,22 100,4 120,10"
          fill="none" stroke="#4FB8A6" strokeWidth="4"
          strokeLinecap="round" strokeLinejoin="round"
        />
        <circle cx="120" cy="10" r="5" fill="#4FB8A6" />
      </g>
      <text x="190" y="42" fontSize="46" fontFamily="'IBM Plex Mono', monospace" fill="#D4A24E">{"}"}</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Main                                                               */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  return (
    <div
      style={{
        background: "#0F1E1C",
        color: "#F1EFE7",
        fontFamily: "'Inter', sans-serif",
        minHeight: "100vh",
      }}
      className="w-full"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        .display { font-family: 'Space Grotesk', sans-serif; }
        .mono { font-family: 'IBM Plex Mono', monospace; }
        ::selection { background:#D4A24E; color:#0F1E1C; }
        a { text-decoration:none; }
      `}</style>

      {/* NAV */}
      <header className="max-w-5xl mx-auto px-6 sm:px-10 pt-8 flex items-center justify-between">
        <span className="mono text-sm tracking-widest" style={{ color: "#9FB8B4" }}>
          MJ / PORTFOLIO
        </span>
        <nav className="hidden sm:flex gap-8 mono text-xs tracking-wider" style={{ color: "#9FB8B4" }}>
          <a href="#work" className="hover:text-white transition-colors">WORK</a>
          <a href="#experience" className="hover:text-white transition-colors">EXPERIENCE</a>
          <a href="#skills" className="hover:text-white transition-colors">SKILLS</a>
          <a href="#contact" className="hover:text-white transition-colors">CONTACT</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 pt-20 pb-24">
        <Reveal>
          <SignatureMark />
        </Reveal>
        <Reveal delay={100}>
          <h1 className="display font-semibold leading-[1.05] mt-6" style={{ fontSize: "clamp(2.4rem, 6vw, 4.4rem)" }}>
            Misbah Jabeen
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-4 text-lg sm:text-xl max-w-xl" style={{ color: "#C9D6D3" }}>
            BSCS Graduate | Full-Stack Developer &amp; Data Analyst
          </p>
        </Reveal>
        <Reveal delay={260}>
          <p className="mt-3 text-sm max-w-xl" style={{ color: "#9FB8B4" }}>
            JavaScript, React, Node.js, SQL &amp; Python — building data-driven web applications.
            3 years teaching experience · certified Full-Stack Web Development intern at NeuroFive Solutions.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#work"
              className="mono text-xs tracking-wider px-5 py-3 rounded-sm inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5"
              style={{ background: "#4FB8A6", color: "#0F1E1C" }}
            >
              VIEW WORK <ChevronRight size={14} />
            </a>
            <a
              href="#contact"
              className="mono text-xs tracking-wider px-5 py-3 rounded-sm border inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5"
              style={{ borderColor: "#2A3E3D", color: "#F1EFE7" }}
            >
              GET IN TOUCH
            </a>
          </div>
        </Reveal>
      </section>

      {/* WORK — DATA ANALYTICS */}
      <section id="work" className="max-w-5xl mx-auto px-6 sm:px-10 py-16">
        <Reveal>
          <SectionLabel>Data Analytics Projects</SectionLabel>
        </Reveal>

        <Reveal delay={80}>
          <div
            className="rounded-lg p-6 sm:p-8 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{ background: "#15302C", border: "1px solid #2A3E3D" }}
          >
            <div>
              <span className="mono text-xs" style={{ color: "#D4A24E" }}>FULL WRITE-UP</span>
              <p className="display text-lg mt-1">Internship Data Analytics Submission</p>
              <p className="text-sm mt-1 max-w-md" style={{ color: "#C9D6D3" }}>
                All 4 tasks in one document — cleaning pipeline, segmentation, hypothesis
                testing, and forecasting — with full source code appendix.
              </p>
            </div>
            <a
              href="#"
              className="mono text-xs px-4 py-2.5 rounded-sm inline-flex items-center gap-2 shrink-0"
              style={{ background: "#4FB8A6", color: "#0F1E1C" }}
            >
              [ ADD PDF LINK ] <ArrowUpRight size={12} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div
            className="rounded-lg p-6 sm:p-8 mb-10"
            style={{ background: "#15302C", border: "1px solid #2A3E3D" }}
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <span className="mono text-xs" style={{ color: "#9FB8B4" }}>DAILY REVENUE — POST-CLEANING SIGNAL</span>
                <p className="mt-2 max-w-md text-sm" style={{ color: "#C9D6D3" }}>
                  Sample output from the retail-cleaning pipeline: seasonal demand recovered after
                  outlier filtering and imputation.
                </p>
              </div>
              <div className="flex items-center gap-2 mono text-xs" style={{ color: "#D4A24E" }}>
                <BarChart3 size={14} /> +117% seasonal peak
              </div>
            </div>
            <div className="h-40 mt-6 -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueTrend}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4FB8A6" stopOpacity={0.55} />
                      <stop offset="100%" stopColor="#4FB8A6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="m" stroke="#5C726E" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: "#0F1E1C", border: "1px solid #2A3E3D", fontSize: 12 }}
                    labelStyle={{ color: "#F1EFE7" }}
                  />
                  <Area type="monotone" dataKey="v" stroke="#4FB8A6" strokeWidth={2} fill="url(#rev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5">
          {dataProjects.map((proj, i) => (
            <Reveal key={proj.title} delay={i * 90}>
              <div
                className="group rounded-lg p-6 sm:p-7 transition-colors"
                style={{ background: "#122522", border: "1px solid #223532" }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="mono text-xs" style={{ color: "#D4A24E" }}>{proj.tag}</span>
                    <h3 className="display text-xl sm:text-2xl font-medium mt-2">{proj.title}</h3>
                    <p className="text-sm mt-3 max-w-lg" style={{ color: "#C9D6D3" }}>{proj.blurb}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {proj.stack.map((s) => (
                        <span
                          key={s}
                          className="mono text-[11px] px-2.5 py-1 rounded-full"
                          style={{ background: "#0F1E1C", color: "#9FB8B4", border: "1px solid #2A3E3D" }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="display text-3xl font-semibold" style={{ color: "#4FB8A6" }}>{proj.metric}</div>
                    <div className="mono text-[11px]" style={{ color: "#9FB8B4" }}>{proj.metricLabel}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WORK — FULL STACK */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-16">
        <Reveal>
          <SectionLabel>Full-Stack Projects</SectionLabel>
        </Reveal>
        <Reveal delay={80}>
          <div
            className="rounded-lg p-6 sm:p-7"
            style={{ background: "#122522", border: "1px solid #223532" }}
          >
            <span className="mono text-xs" style={{ color: "#D4A24E" }}>01 · FULL PIPELINE</span>
            <h3 className="display text-xl sm:text-2xl font-medium mt-2">PricePulse — Price Trend Analytics Platform</h3>
            <p className="text-sm mt-3 max-w-lg" style={{ color: "#C9D6D3" }}>
              A complete data pipeline: a Node.js scraper collects product pricing, stores it
              in a SQL database, a Python/pandas layer analyzes trends and volatility, an
              Express API serves the results, and a React dashboard visualizes it — the same
              pipeline this portfolio's data projects are built on, wired end-to-end.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {["React", "Node.js", "Express", "Python / Pandas", "SQL", "Recharts"].map((s) => (
                <span key={s} className="mono text-[11px] px-2.5 py-1 rounded-full"
                  style={{ background: "#0F1E1C", color: "#9FB8B4", border: "1px solid #2A3E3D" }}>
                  {s}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 mt-5">
              <a href="#" className="mono text-xs px-4 py-2.5 rounded-sm inline-flex items-center gap-2"
                 style={{ background: "#4FB8A6", color: "#0F1E1C" }}>
                [ ADD GITHUB REPO LINK ] <ArrowUpRight size={12} />
              </a>
              <a href="#" className="mono text-xs px-4 py-2.5 rounded-sm border inline-flex items-center gap-2"
                 style={{ borderColor: "#2A3E3D", color: "#F1EFE7" }}>
                [ ADD LIVE DEMO LINK ] <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-5xl mx-auto px-6 sm:px-10 py-16">
        <Reveal>
          <SectionLabel>Experience</SectionLabel>
        </Reveal>
        <Reveal delay={80}>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
            <div className="mono text-xs shrink-0" style={{ color: "#9FB8B4", minWidth: "110px" }}>
              JUL 2026
            </div>
            <div>
              <h3 className="display text-xl font-medium">Full-Stack Web Development Intern</h3>
              <p className="text-sm mt-1" style={{ color: "#D4A24E" }}>NeuroFive Solutions</p>
              <p className="text-sm mt-3 max-w-lg" style={{ color: "#C9D6D3" }}>
                Completed the Full-Stack Web Development track, July 2026 Cohort.
                Certificate ID 26070397 — verifiable at neurofivesolutions.com/verify.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 mt-10">
            <div className="mono text-xs shrink-0" style={{ color: "#9FB8B4", minWidth: "110px" }}>
              [ ADD DATES ]
            </div>
            <div>
              <h3 className="display text-xl font-medium">Teacher</h3>
              <p className="text-sm mt-1" style={{ color: "#D4A24E" }}>[ Add school / institution name ]</p>
              <p className="text-sm mt-3 max-w-lg" style={{ color: "#C9D6D3" }}>
                3 years teaching experience — built strong skills in breaking down complex
                material clearly, structured planning, and communicating with varied audiences.
                Directly transferable to technical documentation, onboarding, and team collaboration.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-5xl mx-auto px-6 sm:px-10 py-16">
        <Reveal>
          <SectionLabel>Skills</SectionLabel>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-8">
          <Reveal delay={80}>
            <div className="rounded-lg p-6" style={{ background: "#122522", border: "1px solid #223532" }}>
              <div className="flex items-center gap-2 mb-4">
                <Database size={16} style={{ color: "#4FB8A6" }} />
                <span className="mono text-xs tracking-wider" style={{ color: "#9FB8B4" }}>DATA ANALYTICS</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {dataSkills.map((s) => (
                  <span key={s} className="mono text-[11px] px-2.5 py-1 rounded-full"
                    style={{ background: "#0F1E1C", color: "#C9D6D3", border: "1px solid #2A3E3D" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="rounded-lg p-6" style={{ background: "#122522", border: "1px solid #223532" }}>
              <div className="flex items-center gap-2 mb-4">
                <Layers size={16} style={{ color: "#D4A24E" }} />
                <span className="mono text-xs tracking-wider" style={{ color: "#9FB8B4" }}>FULL-STACK DEVELOPMENT</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {devSkills.map((s) => (
                  <span key={s} className="mono text-[11px] px-2.5 py-1 rounded-full"
                    style={{ background: "#0F1E1C", color: "#C9D6D3", border: "1px solid #2A3E3D" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-5xl mx-auto px-6 sm:px-10 py-20">
        <Reveal>
          <div
            className="rounded-lg p-8 sm:p-12"
            style={{ background: "linear-gradient(135deg, #15302C, #122522)", border: "1px solid #223532" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} style={{ color: "#D4A24E" }} />
              <span className="mono text-xs tracking-wider" style={{ color: "#9FB8B4" }}>OPEN TO OPPORTUNITIES</span>
            </div>
            <h2 className="display font-semibold" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
              Let's build something.
            </h2>
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="https://www.linkedin.com/in/misbah-jabeen-57b1a5263"
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 mono text-xs px-5 py-3 rounded-sm transition-transform hover:-translate-y-0.5"
                style={{ background: "#F1EFE7", color: "#0F1E1C" }}
              >
                <Linkedin size={14} /> LINKEDIN <ArrowUpRight size={12} />
              </a>
              <a
                href="mailto:your.email@example.com"
                className="inline-flex items-center gap-2 mono text-xs px-5 py-3 rounded-sm border transition-transform hover:-translate-y-0.5"
                style={{ borderColor: "#3A4E4B", color: "#F1EFE7" }}
              >
                <Mail size={14} /> [ ADD EMAIL ]
              </a>
              <a
                href="https://github.com/yourusername"
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 mono text-xs px-5 py-3 rounded-sm border transition-transform hover:-translate-y-0.5"
                style={{ borderColor: "#3A4E4B", color: "#F1EFE7" }}
              >
                <Github size={14} /> [ ADD GITHUB ]
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="max-w-5xl mx-auto px-6 sm:px-10 pb-10">
        <p className="mono text-[11px]" style={{ color: "#5C726E" }}>
          © {new Date().getFullYear()} Misbah Jabeen — built with React.
        </p>
      </footer>
    </div>
  );
}
