import { useState } from "react";

const CATEGORIES = [
  { id: "meat",    label: "Meat",        icon: "🥩", color: "#c0392b" },
  { id: "chicken", label: "Chicken",     icon: "🍗", color: "#e67e22" },
  { id: "dry",     label: "Dry Grocery", icon: "🥫", color: "#2980b9" },
  { id: "bread",   label: "Bread",       icon: "🍞", color: "#d4a017" },
];

const fmt = (n) => {
  const num = parseFloat(n) || 0;
  return "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const blankRow = () => ({ id: Math.random(), item: "", vendor: "", receiver: "", amount: "" });

const initData = () => {
  const obj = {};
  CATEGORIES.forEach(c => { obj[c.id] = [blankRow(), blankRow(), blankRow()]; });
  return obj;
};

export default function Budget() {
  const [weekOf, setWeekOf] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay() + 1);
    return d.toISOString().split("T")[0];
  });
  const [data, setData] = useState(initData);
  const [activeTab, setActiveTab] = useState("meat");
  const [view, setView] = useState("entry"); // entry | summary

  const updateRow = (catId, rowId, field, value) => {
    setData(prev => ({
      ...prev,
      [catId]: prev[catId].map(r => r.id === rowId ? { ...r, [field]: value } : r),
    }));
  };

  const addRow = (catId) => {
    setData(prev => ({ ...prev, [catId]: [...prev[catId], blankRow()] }));
  };

  const removeRow = (catId, rowId) => {
    setData(prev => ({
      ...prev,
      [catId]: prev[catId].filter(r => r.id !== rowId),
    }));
  };

  const catTotal = (catId) =>
    data[catId].reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);

  const grandTotal = CATEGORIES.reduce((s, c) => s + catTotal(c.id), 0);

  const activeCat = CATEGORIES.find(c => c.id === activeTab);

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
        padding: "14px 20px", textAlign: "center",
        boxShadow: "0 4px 20px rgba(212,160,23,0.5)",
      }}>
        <div style={{ fontSize: 10, letterSpacing: 5, color: "#4a2c00", textTransform: "uppercase", marginBottom: 2 }}>
          Weekly Purchasing Budget
        </div>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: "bold", color: "#1a0a00" }}>
          🛍️ My Supermarket
        </h1>
      </div>

      {/* WEEK + VIEW TOGGLE */}
      <div style={{
        background: "rgba(0,0,0,0.35)", padding: "12px 20px",
        display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 12, color: "#f0c040" }}>Week of:</span>
          <input type="date" value={weekOf} onChange={e => setWeekOf(e.target.value)}
            style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(212,160,23,0.5)", borderRadius: 7, padding: "5px 10px", color: "#fff", fontSize: 12 }} />
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["entry", "summary"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{
              background: view === v ? "linear-gradient(135deg,#d4a017,#f0c040)" : "rgba(255,255,255,0.08)",
              border: "none", borderRadius: 20, padding: "7px 18px",
              color: view === v ? "#1a0a00" : "#ccc", fontWeight: view === v ? "bold" : "normal",
              cursor: "pointer", fontSize: 12,
              boxShadow: view === v ? "0 3px 10px rgba(212,160,23,0.5)" : "none",
            }}>
              {v === "entry" ? "📋 Order Entry" : "📊 Summary"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 14px 40px" }}>

        {/* ══════ ORDER ENTRY ══════ */}
        {view === "entry" && <>

          {/* Grand total bar */}
          <div style={{
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,160,23,0.25)",
            borderRadius: 14, padding: "14px 20px", marginBottom: 18,
            display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10,
          }}>
            <div>
              <div style={{ fontSize: 11, color: "#aaa", letterSpacing: 1, textTransform: "uppercase" }}>Week Total</div>
              <div style={{ fontSize: 28, fontWeight: "bold", color: "#f0c040" }}>{fmt(grandTotal)}</div>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {CATEGORIES.map(c => (
                <div key={c.id} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: c.color, fontWeight: "bold" }}>{c.icon} {c.label}</div>
                  <div style={{ fontSize: 14, fontWeight: "bold", color: "#fff" }}>{fmt(catTotal(c.id))}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Category tabs */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            {CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => setActiveTab(cat.id)} style={{
                background: activeTab === cat.id ? cat.color : "rgba(255,255,255,0.07)",
                border: `2px solid ${activeTab === cat.id ? cat.color : "rgba(255,255,255,0.12)"}`,
                borderRadius: 10, padding: "9px 20px", cursor: "pointer",
                color: "#fff", fontSize: 14, fontWeight: activeTab === cat.id ? "bold" : "normal",
                boxShadow: activeTab === cat.id ? `0 4px 14px ${cat.color}66` : "none",
              }}>
                {cat.icon} {cat.label}
                <span style={{ display: "block", fontSize: 11, opacity: 0.85, marginTop: 1 }}>{fmt(catTotal(cat.id))}</span>
              </button>
            ))}
          </div>

          {/* Entry table */}
          <div style={{
            background: "rgba(255,255,255,0.05)",
            border: `2px solid ${activeCat.color}55`,
            borderRadius: 16, padding: "20px",
          }}>
            <div style={{ fontSize: 16, fontWeight: "bold", marginBottom: 16, color: activeCat.color }}>
              {activeCat.icon} {activeCat.label} &nbsp;
              <span style={{ fontSize: 13, color: "#aaa", fontWeight: "normal" }}>
                Week of {weekOf}
              </span>
            </div>

            {/* Column headers */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "2fr 2fr 2fr 1.2fr 36px",
              gap: 8, marginBottom: 8, padding: "0 4px",
            }}>
              {["Item / Product", "Vendor Name", "Receiver Name", "Amount $", ""].map((h, i) => (
                <div key={i} style={{ fontSize: 10, color: "#f0c040", letterSpacing: 1, textTransform: "uppercase" }}>{h}</div>
              ))}
            </div>

            {/* Rows */}
            {data[activeTab].map((row, idx) => (
              <div key={row.id} style={{
                display: "grid",
                gridTemplateColumns: "2fr 2fr 2fr 1.2fr 36px",
                gap: 8, marginBottom: 8, alignItems: "center",
              }}>
                <input
                  value={row.item}
                  onChange={e => updateRow(activeTab, row.id, "item", e.target.value)}
                  placeholder="e.g. Ribeye steak"
                  style={inputStyle}
                />
                <input
                  value={row.vendor}
                  onChange={e => updateRow(activeTab, row.id, "vendor", e.target.value)}
                  placeholder="Vendor name"
                  style={inputStyle}
                />
                <input
                  value={row.receiver}
                  onChange={e => updateRow(activeTab, row.id, "receiver", e.target.value)}
                  placeholder="Receiver name"
                  style={inputStyle}
                />
                <input
                  type="number"
                  value={row.amount}
                  onChange={e => updateRow(activeTab, row.id, "amount", e.target.value)}
                  placeholder="0.00"
                  style={{ ...inputStyle, textAlign: "right" }}
                />
                <button onClick={() => removeRow(activeTab, row.id)}
                  style={{ background: "rgba(231,76,60,0.2)", border: "1px solid rgba(231,76,60,0.35)", borderRadius: 7, color: "#e74c3c", cursor: "pointer", fontSize: 16, padding: "4px", lineHeight: 1 }}>
                  ×
                </button>
              </div>
            ))}

            {/* Subtotal row */}
            <div style={{
              display: "grid", gridTemplateColumns: "2fr 2fr 2fr 1.2fr 36px",
              gap: 8, marginTop: 12, borderTop: `1px solid ${activeCat.color}44`, paddingTop: 12,
            }}>
              <div style={{ gridColumn: "1 / 4", textAlign: "right", fontSize: 13, color: "#aaa", paddingRight: 8 }}>
                {activeCat.label} Subtotal:
              </div>
              <div style={{ fontSize: 16, fontWeight: "bold", color: activeCat.color, textAlign: "right" }}>
                {fmt(catTotal(activeTab))}
              </div>
              <div />
            </div>

            <button onClick={() => addRow(activeTab)} style={{
              marginTop: 14, background: `${activeCat.color}22`,
              border: `1px dashed ${activeCat.color}88`,
              borderRadius: 8, padding: "9px", color: activeCat.color,
              cursor: "pointer", fontSize: 13, width: "100%",
            }}>
              + Add Row
            </button>
          </div>
        </>}

        {/* ══════ SUMMARY ══════ */}
        {view === "summary" && <>
          <div style={{
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,160,23,0.3)",
            borderRadius: 16, padding: "20px 22px", textAlign: "center", marginBottom: 20,
          }}>
            <div style={{ fontSize: 11, color: "#aaa", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>
              Week of {weekOf}
            </div>
            <div style={{ fontSize: 42, fontWeight: "bold", color: "#f0c040" }}>{fmt(grandTotal)}</div>
            <div style={{ fontSize: 12, color: "#aaa", marginTop: 4 }}>Total Weekly Purchasing</div>
          </div>

          {/* Category bars */}
          <div style={{
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,160,23,0.2)",
            borderRadius: 16, padding: "20px 22px", marginBottom: 20,
          }}>
            <div style={{ fontSize: 11, color: "#f0c040", letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>By Category</div>
            {CATEGORIES.map(cat => {
              const total = catTotal(cat.id);
              const pct = grandTotal > 0 ? Math.round((total / grandTotal) * 100) : 0;
              return (
                <div key={cat.id} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 13 }}>
                    <span>{cat.icon} {cat.label}</span>
                    <span style={{ fontWeight: "bold", color: cat.color }}>{fmt(total)} <span style={{ color: "#888", fontWeight: "normal", fontSize: 11 }}>{pct}%</span></span>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 6, height: 10 }}>
                    <div style={{ background: cat.color, borderRadius: 6, height: "100%", width: `${pct}%`, transition: "width 0.4s" }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed tables per category */}
          {CATEGORIES.map(cat => {
            const rows = data[cat.id].filter(r => r.item.trim() || r.vendor.trim() || r.amount);
            if (!rows.length) return null;
            return (
              <div key={cat.id} style={{
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${cat.color}44`,
                borderRadius: 14, padding: "18px 20px", marginBottom: 16,
              }}>
                <div style={{ fontSize: 15, fontWeight: "bold", marginBottom: 12, color: cat.color }}>
                  {cat.icon} {cat.label}
                </div>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr>
                      {["Item / Product", "Vendor Name", "Receiver Name", "Amount"].map(h => (
                        <th key={h} style={{
                          padding: "8px 10px", textAlign: "left",
                          background: "rgba(0,0,0,0.25)", color: "#f0c040",
                          fontSize: 10, letterSpacing: 1, textTransform: "uppercase",
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr key={r.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.03)" : "transparent" }}>
                        <td style={{ padding: "8px 10px", color: "#eee" }}>{r.item || "—"}</td>
                        <td style={{ padding: "8px 10px", color: "#ccc" }}>{r.vendor || "—"}</td>
                        <td style={{ padding: "8px 10px", color: "#ccc" }}>{r.receiver || "—"}</td>
                        <td style={{ padding: "8px 10px", color: cat.color, fontWeight: "bold", textAlign: "right" }}>{fmt(r.amount)}</td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan={3} style={{ padding: "9px 10px", textAlign: "right", color: "#f0c040", fontWeight: "bold", fontSize: 13 }}>
                        {cat.label} Total:
                      </td>
                      <td style={{ padding: "9px 10px", color: cat.color, fontWeight: "bold", fontSize: 15, textAlign: "right" }}>
                        {fmt(catTotal(cat.id))}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
          })}

          {/* Grand total row */}
          <div style={{
            background: "rgba(212,160,23,0.1)", border: "1px solid rgba(212,160,23,0.4)",
            borderRadius: 12, padding: "14px 22px",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div style={{ fontSize: 15, fontWeight: "bold", color: "#f0c040" }}>GRAND TOTAL</div>
            <div style={{ fontSize: 24, fontWeight: "bold", color: "#f0c040" }}>{fmt(grandTotal)}</div>
          </div>
        </>}

      </div>
    </div>
  );
}

const inputStyle = {
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.14)",
  borderRadius: 7,
  padding: "8px 10px",
  color: "#fff",
  fontFamily: "Arial",
  fontSize: 12,
  width: "100%",
  boxSizing: "border-box",
};
