import { useState } from "react";
import Pathway from "./Pathway.jsx";
import Budget from "./Budget.jsx";

export default function App() {
  const [page, setPage] = useState("home");

  const nav = (p) => setPage(p);

  if (page === "pathway") return <><NavBar onHome={() => nav("home")} title="Store Pathway" /><Pathway /></>;
  if (page === "budget")  return <><NavBar onHome={() => nav("home")} title="Purchasing Budget" /><Budget /></>;

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      minHeight: "100vh",
      background: "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)",
      color: "#f0f0f0",
    }}>
      {/* HEADER */}
      <div style={{
        background: "linear-gradient(90deg,#b8860b,#f0c040,#b8860b)",
        padding: "30px 20px", textAlign: "center",
        boxShadow: "0 4px 24px rgba(212,160,23,0.5)",
      }}>
        <div style={{ fontSize: 50 }}>🏪</div>
        <h1 style={{ margin: "8px 0 4px", fontSize: 28, fontWeight: "bold", color: "#1a0a00", letterSpacing: 2 }}>
          My Supermarket
        </h1>
        <div style={{ fontSize: 12, color: "#5a3800", letterSpacing: 2, textTransform: "uppercase" }}>
          Store Management System
        </div>
      </div>

      {/* CARDS */}
      <div style={{ maxWidth: 700, margin: "50px auto", padding: "0 20px", display: "flex", flexDirection: "column", gap: 20 }}>

        <div style={{ fontSize: 13, color: "#f0c040", letterSpacing: 3, textTransform: "uppercase", textAlign: "center", marginBottom: 8 }}>
          Select a Module
        </div>

        {/* Pathway card */}
        <div onClick={() => nav("pathway")} style={{
          background: "rgba(255,255,255,0.06)",
          border: "2px solid rgba(212,160,23,0.3)",
          borderRadius: 20, padding: "30px 28px",
          cursor: "pointer", transition: "all 0.2s",
          display: "flex", alignItems: "center", gap: 24,
        }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.11)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
        >
          <div style={{ fontSize: 52 }}>📋</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", marginBottom: 6 }}>Store Operations Pathway</div>
            <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.6 }}>
              View all departments, employee roles, shift schedules,<br />org chart, and daily opening/closing checklists.
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["26 Employees","6 Departments","Shift Schedule","Daily Checklists"].map(t => (
                <span key={t} style={{ background: "rgba(212,160,23,0.15)", border: "1px solid rgba(212,160,23,0.3)", borderRadius: 20, padding: "3px 12px", fontSize: 11, color: "#f0c040" }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ marginLeft: "auto", fontSize: 24, color: "#f0c040" }}>›</div>
        </div>

        {/* Budget card */}
        <div onClick={() => nav("budget")} style={{
          background: "rgba(255,255,255,0.06)",
          border: "2px solid rgba(212,160,23,0.3)",
          borderRadius: 20, padding: "30px 28px",
          cursor: "pointer", transition: "all 0.2s",
          display: "flex", alignItems: "center", gap: 24,
        }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.11)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
        >
          <div style={{ fontSize: 52 }}>🛍️</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", marginBottom: 6 }}>Weekly Purchasing Budget</div>
            <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.6 }}>
              Enter weekly orders by category with vendor name,<br />receiver name, and amount. View full summary report.
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["Meat","Chicken","Dry Grocery","Bread"].map(t => (
                <span key={t} style={{ background: "rgba(212,160,23,0.15)", border: "1px solid rgba(212,160,23,0.3)", borderRadius: 20, padding: "3px 12px", fontSize: 11, color: "#f0c040" }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ marginLeft: "auto", fontSize: 24, color: "#f0c040" }}>›</div>
        </div>

        <div style={{ textAlign: "center", fontSize: 11, color: "#555", marginTop: 20, letterSpacing: 1 }}>
          MY SUPERMARKET · STORE MANAGEMENT SYSTEM
        </div>
      </div>
    </div>
  );
}

function NavBar({ onHome, title }) {
  return (
    <div style={{
      background: "linear-gradient(90deg,#b8860b,#f0c040,#b8860b)",
      padding: "12px 20px",
      display: "flex", alignItems: "center", gap: 14,
      boxShadow: "0 3px 16px rgba(212,160,23,0.4)",
      position: "sticky", top: 0, zIndex: 100,
    }}>
      <button onClick={onHome} style={{
        background: "rgba(0,0,0,0.15)", border: "none", borderRadius: 8,
        padding: "6px 14px", cursor: "pointer", color: "#1a0a00", fontSize: 13, fontWeight: "bold",
      }}>← Home</button>
      <div style={{ fontSize: 15, fontWeight: "bold", color: "#1a0a00" }}>🏪 My Supermarket — {title}</div>
    </div>
  );
}
