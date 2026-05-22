import { useState } from "react";

// ── DATA ────────────────────────────────────────────────────────────────────
const departments = [
  {
    id: "meat",
    name: "Meat Section",
    icon: "🥩",
    color: "#c0392b",
    light: "#fdecea",
    border: "#e74c3c",
    head: "Meat Section Manager",
    roles: [
      { title: "Full-Time Butcher", count: 4, type: "full", icon: "👨‍🍳" },
      { title: "Part-Time Assistant", count: 4, type: "part", icon: "🧑‍🍳" },
    ],
    total: 8,
    duties: [
      "Cutting, trimming & packaging meat to order",
      "Maintaining display case temperatures",
      "FIFO stock rotation every shift",
      "Sanitising cutting boards & equipment",
      "Customer counter service & special cuts",
      "Daily waste & shrinkage log",
    ],
  },
  {
    id: "shelves",
    name: "Shelving",
    icon: "📦",
    color: "#2980b9",
    light: "#eaf4fc",
    border: "#3498db",
    head: "Floor Supervisor",
    roles: [
      { title: "Shelf Boy", count: 4, type: "full", icon: "🛒" },
    ],
    total: 4,
    duties: [
      "Stock shelves before store opens",
      "Rotate products (FIFO – first in, first out)",
      "Check & pull expired items daily",
      "Maintain correct shelf price tags",
      "Keep aisles clear & clean throughout shift",
      "Report out-of-stock items to supervisor",
    ],
  },
  {
    id: "cashiers",
    name: "Cashiers",
    icon: "💳",
    color: "#27ae60",
    light: "#eafaf1",
    border: "#2ecc71",
    head: "Head Cashier",
    roles: [
      { title: "Cashier", count: 6, type: "full", icon: "🧾" },
    ],
    total: 6,
    duties: [
      "Open till & count starting float",
      "Scan & process all customer transactions",
      "Handle cash, card & mobile payments",
      "Issue receipts & manage returns/refunds",
      "Reconcile till at end of each shift",
      "Report discrepancies to head cashier",
    ],
  },
  {
    id: "invoices",
    name: "Invoice Clerks",
    icon: "📋",
    color: "#8e44ad",
    light: "#f5eef8",
    border: "#9b59b6",
    head: "Accounts Supervisor",
    roles: [
      { title: "Invoice Entry Clerk", count: 2, type: "full", icon: "💻" },
    ],
    total: 2,
    duties: [
      "Receive & verify supplier delivery notes",
      "Enter all invoices into the system same-day",
      "Match quantities received to purchase orders",
      "File physical & digital invoice copies",
      "Flag discrepancies to purchasing manager",
      "Prepare weekly accounts payable summary",
    ],
  },
  {
    id: "purchasing",
    name: "Purchasing",
    icon: "🛍️",
    color: "#d35400",
    light: "#fef5ec",
    border: "#e67e22",
    head: "Purchasing Manager",
    roles: [
      { title: "Purchasing Manager", count: 1, type: "full", icon: "📊" },
      { title: "Purchasing Assistant", count: 1, type: "full", icon: "🤝" },
    ],
    total: 2,
    duties: [
      "Monitor stock levels & reorder points daily",
      "Negotiate pricing & terms with suppliers",
      "Issue purchase orders for all departments",
      "Coordinate delivery schedules & receiving",
      "Review invoice discrepancies with clerks",
      "Report weekly purchasing spend to owner",
    ],
  },
  {
    id: "parching",
    name: "Parching / Misc",
    icon: "🔧",
    color: "#7f8c8d",
    light: "#f0f3f4",
    border: "#95a5a6",
    head: "Store Manager",
    roles: [
      { title: "Parching Guy", count: 1, type: "full", icon: "🧰" },
      { title: "Helper / Floater", count: 1, type: "full", icon: "🤸" },
    ],
    total: 2,
    duties: [
      "Handle general store maintenance tasks",
      "Support purchasing team with physical tasks",
      "Assist with heavy deliveries & loading",
      "Carry out odd jobs across all departments",
      "Report maintenance issues to manager",
    ],
  },
];

// ── SHIFT SCHEDULE ──────────────────────────────────────────────────────────
const shifts = [
  {
    name: "Morning Shift",
    time: "6:00 AM – 2:00 PM",
    icon: "🌅",
    color: "#e67e22",
    staff: [
      { dept: "🥩 Meat Section", role: "2 Full-Time Butchers + 2 PT Assistants" },
      { dept: "📦 Shelving", role: "2 Shelf Boys — pre-open restocking" },
      { dept: "💳 Cashiers", role: "3 Cashiers on tills" },
      { dept: "📋 Invoices", role: "1 Invoice Clerk — delivery window" },
      { dept: "🛍️ Purchasing", role: "Purchasing Manager + Assistant" },
      { dept: "🔧 Parching/Helper", role: "Parching Guy — maintenance rounds" },
    ],
  },
  {
    name: "Afternoon Shift",
    time: "2:00 PM – 10:00 PM",
    icon: "🌇",
    color: "#2980b9",
    staff: [
      { dept: "🥩 Meat Section", role: "2 Full-Time Butchers + 2 PT Assistants" },
      { dept: "📦 Shelving", role: "2 Shelf Boys — restock & facing" },
      { dept: "💳 Cashiers", role: "3 Cashiers — peak hour coverage" },
      { dept: "📋 Invoices", role: "1 Invoice Clerk — data entry close-out" },
      { dept: "🛍️ Purchasing", role: "Assistant only (Mon–Fri)" },
      { dept: "🔧 Helper", role: "Floater — support where needed" },
    ],
  },
];

// ── CHECKLISTS ──────────────────────────────────────────────────────────────
const checklistData = {
  opening: {
    label: "Opening Checklist",
    icon: "🌅",
    color: "#e67e22",
    items: [
      "Unlock store & disable alarm system",
      "Switch on all refrigeration units & verify temps",
      "Count & verify cashier float for each till",
      "Brief all department supervisors (5-min stand-up)",
      "Shelf boys complete morning restock before opening",
      "Meat section: set up display case & verify freshness",
      "Confirm purchasing team received overnight orders",
      "Check cleanliness of all public-facing areas",
      "Ensure price tags are correct on all shelves",
      "Parching guy: complete maintenance walkthrough",
      "Open store on time & unlock entry doors",
    ],
  },
  operations: {
    label: "Mid-Day Operations",
    icon: "⚙️",
    color: "#27ae60",
    items: [
      "Receive & check all incoming supplier deliveries",
      "Invoice clerks enter deliveries within 1 hour of receipt",
      "Purchasing team review stock vs reorder levels",
      "Shelf boys refill shelves & rotate stock each shift",
      "Meat team: restock display case at midday",
      "Head cashier check all tills at midday",
      "Supervisors walk floors every 2 hours",
      "Identify & pull any expired or damaged products",
      "Log customer complaints or incidents immediately",
      "Respond to low-stock alerts from shelving team",
      "Helper: assist with deliveries & cross-department tasks",
    ],
  },
  closing: {
    label: "Closing Checklist",
    icon: "🌙",
    color: "#8e44ad",
    items: [
      "Announce store closing 15 minutes before close",
      "All cashiers reconcile tills & submit cash count",
      "Meat section: wrap & refrigerate all remaining stock",
      "Shelf boys: final facing & note all out-of-stocks",
      "Invoice clerks: complete all entries & file documents",
      "Purchasing: send next-day orders to suppliers",
      "Clean & sanitise all work areas & equipment",
      "Parching guy: final maintenance & facility check",
      "Lock all refrigeration units & verify temperatures",
      "Set alarm & secure all entry points",
      "Supervisor signs off daily operations log",
    ],
  },
};

const workflow = [
  { label: "Purchasing", desc: "Manager & assistant order stock", icon: "🛍️", color: "#d35400" },
  { label: "Receiving", desc: "Deliveries checked & invoices entered", icon: "📋", color: "#8e44ad" },
  { label: "Shelving", desc: "Shelf boys stock the floor", icon: "📦", color: "#2980b9" },
  { label: "Meat Prep", desc: "Butchers prepare & display cuts", icon: "🥩", color: "#c0392b" },
  { label: "Checkout", desc: "Cashiers process all sales", icon: "💳", color: "#27ae60" },
];

const TOTAL = departments.reduce((s, d) => s + d.total, 0);
const FT = departments.flatMap(d => d.roles).filter(r => r.type === "full").reduce((s, r) => s + r.count, 0);
const PT = TOTAL - FT;

const TABS = [
  { id: "Overview", icon: "🏠" },
  { id: "Departments", icon: "🏬" },
  { id: "Shifts", icon: "🕐" },
  { id: "Checklists", icon: "✅" },
];

const sectionStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(212,160,23,0.2)",
  borderRadius: 16,
  padding: "22px 24px",
  marginBottom: 24,
};

const headStyle = {
  margin: "0 0 16px 0",
  fontSize: 12,
  letterSpacing: 4,
  color: "#f0c040",
  fontFamily: "Arial",
  textTransform: "uppercase",
};

export default function Pathway() {
  const [tab, setTab] = useState("Overview");
  const [activeDept, setActiveDept] = useState(null);
  const [activeShift, setActiveShift] = useState(0);
  const [activeChecklist, setActiveChecklist] = useState("opening");
  const [checked, setChecked] = useState({});

  const toggleCheck = (list, idx) => {
    const key = `${list}-${idx}`;
    setChecked(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const listProgress = (listKey) => {
    const items = checklistData[listKey].items;
    const done = items.filter((_, i) => checked[`${listKey}-${i}`]).length;
    return { done, total: items.length };
  };

  return (
    <div style={{
      fontFamily: "'Georgia', serif",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      color: "#f0f0f0",
    }}>
      {/* HEADER */}
      <div style={{
        background: "linear-gradient(90deg, #b8860b, #f0c040, #b8860b)",
        padding: "16px 24px",
        textAlign: "center",
        boxShadow: "0 4px 20px rgba(212,160,23,0.5)",
      }}>
        <div style={{ fontSize: 10, letterSpacing: 6, color: "#4a2c00", fontFamily: "Arial", textTransform: "uppercase", marginBottom: 2 }}>Operations Pathway</div>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: "bold", color: "#1a0a00", letterSpacing: 2 }}>🏪 My Supermarket</h1>
        <div style={{ fontSize: 11, color: "#5a3800", marginTop: 3, fontFamily: "Arial" }}>
          {TOTAL} Employees · {FT} Full-Time · {PT} Part-Time · 6 Departments
        </div>
      </div>

      {/* TABS */}
      <div style={{ display: "flex", justifyContent: "center", gap: 6, padding: "16px 12px 0", flexWrap: "wrap" }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: tab === t.id ? "linear-gradient(135deg,#d4a017,#f0c040)" : "rgba(255,255,255,0.07)",
            border: tab === t.id ? "none" : "1px solid rgba(255,255,255,0.15)",
            borderRadius: 30,
            padding: "8px 20px",
            color: tab === t.id ? "#1a0a00" : "#ccc",
            fontWeight: tab === t.id ? "bold" : "normal",
            fontSize: 13,
            cursor: "pointer",
            fontFamily: "Arial",
            letterSpacing: 0.5,
            boxShadow: tab === t.id ? "0 3px 12px rgba(212,160,23,0.5)" : "none",
          }}>{t.icon} {t.id}</button>
        ))}
      </div>

      <div style={{ maxWidth: 980, margin: "0 auto", padding: "22px 14px 40px" }}>

        {/* ══════════ OVERVIEW ══════════ */}
        {tab === "Overview" && <>
          {/* Stats */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 26 }}>
            {[
              { label: "Total Staff", value: TOTAL, icon: "👥", col: "#f0c040" },
              { label: "Departments", value: 6, icon: "🏬", col: "#3498db" },
              { label: "Full-Time", value: FT, icon: "⏰", col: "#27ae60" },
              { label: "Part-Time", value: PT, icon: "🕐", col: "#e67e22" },
              { label: "Meat Section", value: 8, icon: "🥩", col: "#c0392b" },
            ].map(b => (
              <div key={b.label} style={{
                background: "rgba(255,255,255,0.07)",
                border: `1px solid ${b.col}44`,
                borderRadius: 12,
                padding: "13px 20px",
                textAlign: "center",
                minWidth: 90,
              }}>
                <div style={{ fontSize: 20 }}>{b.icon}</div>
                <div style={{ fontSize: 24, fontWeight: "bold", color: b.col }}>{b.value}</div>
                <div style={{ fontSize: 10, color: "#aaa", fontFamily: "Arial", letterSpacing: 0.5 }}>{b.label}</div>
              </div>
            ))}
          </div>

          {/* Flow */}
          <div style={sectionStyle}>
            <h2 style={headStyle}>Daily Operations Flow</h2>
            <div style={{ display: "flex", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
              {workflow.map((w, i) => (
                <div key={w.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{
                    background: w.color, borderRadius: 10, padding: "12px 14px", textAlign: "center",
                    minWidth: 100, boxShadow: `0 4px 14px ${w.color}55`,
                  }}>
                    <div style={{ fontSize: 22 }}>{w.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: "bold", color: "#fff", fontFamily: "Arial" }}>{w.label}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.78)", fontFamily: "Arial", marginTop: 3, lineHeight: 1.4 }}>{w.desc}</div>
                  </div>
                  {i < workflow.length - 1 && <div style={{ fontSize: 22, color: "#f0c040", fontWeight: "bold" }}>→</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Org chart */}
          <div style={sectionStyle}>
            <h2 style={headStyle}>Reporting Structure</h2>
            <div style={{ textAlign: "center" }}>
              <div style={{
                display: "inline-block",
                background: "linear-gradient(135deg,#d4a017,#f0c040)",
                color: "#1a0a00", borderRadius: 12, padding: "10px 30px",
                fontWeight: "bold", fontSize: 15, marginBottom: 16,
              }}>👑 Store Owner / General Manager</div>
              <div style={{ width: 2, height: 20, background: "#f0c040", margin: "0 auto" }} />
              <div style={{ display: "flex", justifyContent: "center", position: "relative", flexWrap: "wrap" }}>
                <div style={{ position: "absolute", top: 0, left: "5%", right: "5%", height: 2, background: "#f0c04033" }} />
                {[
                  { title: "Meat Manager", sub: "4FT + 4PT", color: "#c0392b" },
                  { title: "Floor Supervisor", sub: "4 Shelf Boys", color: "#2980b9" },
                  { title: "Head Cashier", sub: "6 Cashiers", color: "#27ae60" },
                  { title: "Accounts Super.", sub: "2 Clerks", color: "#8e44ad" },
                  { title: "Purchasing Mgr", sub: "1 + 1 Asst", color: "#d35400" },
                  { title: "Store Manager", sub: "Parching + Helper", color: "#7f8c8d" },
                ].map(m => (
                  <div key={m.title} style={{ flex: "1 1 120px", display: "flex", flexDirection: "column", alignItems: "center", padding: "0 4px" }}>
                    <div style={{ width: 2, height: 20, background: m.color }} />
                    <div style={{ background: m.color, borderRadius: 9, padding: "7px 8px", textAlign: "center", width: "100%", boxShadow: `0 3px 10px ${m.color}44` }}>
                      <div style={{ fontSize: 10, fontWeight: "bold", fontFamily: "Arial", color: "#fff" }}>{m.title}</div>
                      <div style={{ fontSize: 9, color: "rgba(255,255,255,0.8)", fontFamily: "Arial", marginTop: 2 }}>{m.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>}

        {/* ══════════ DEPARTMENTS ══════════ */}
        {tab === "Departments" && <>
          <div style={{ marginBottom: 14, fontSize: 13, color: "#aaa", fontFamily: "Arial" }}>
            Tap any department to see staff breakdown and key duties.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(278px,1fr))", gap: 14 }}>
            {departments.map(dept => {
              const open = activeDept === dept.id;
              return (
                <div key={dept.id} onClick={() => setActiveDept(open ? null : dept.id)} style={{
                  background: open ? dept.light : "rgba(255,255,255,0.06)",
                  border: `2px solid ${open ? dept.border : "rgba(255,255,255,0.12)"}`,
                  borderRadius: 14, padding: "18px 20px", cursor: "pointer",
                  transition: "all 0.25s", color: open ? "#1a1a1a" : "#f0f0f0",
                  boxShadow: open ? `0 6px 22px ${dept.color}44` : "none",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <span style={{ fontSize: 30 }}>{dept.icon}</span>
                      <div style={{ fontSize: 16, fontWeight: "bold", marginTop: 4 }}>{dept.name}</div>
                      <div style={{ fontSize: 11, fontFamily: "Arial", color: open ? "#555" : "#aaa", marginTop: 2 }}>{dept.head}</div>
                    </div>
                    <div style={{ background: dept.color, color: "#fff", borderRadius: 20, padding: "4px 14px", fontSize: 20, fontWeight: "bold", fontFamily: "Arial" }}>{dept.total}</div>
                  </div>
                  <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {dept.roles.map(r => (
                      <span key={r.title} style={{ background: open ? "rgba(0,0,0,0.09)" : "rgba(255,255,255,0.09)", borderRadius: 8, padding: "3px 10px", fontSize: 11, fontFamily: "Arial" }}>
                        {r.icon} {r.count}× {r.title}
                        <span style={{ marginLeft: 4, fontSize: 9, background: r.type === "full" ? dept.color : "#777", color: "#fff", borderRadius: 4, padding: "1px 5px" }}>
                          {r.type === "full" ? "FT" : "PT"}
                        </span>
                      </span>
                    ))}
                  </div>
                  {open && (
                    <div style={{ marginTop: 14, borderTop: `1px solid ${dept.border}55`, paddingTop: 12 }}>
                      <div style={{ fontSize: 10, fontFamily: "Arial", fontWeight: "bold", color: dept.color, letterSpacing: 1, marginBottom: 8, textTransform: "uppercase" }}>Key Duties</div>
                      {dept.duties.map((d, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 7, fontSize: 12, fontFamily: "Arial", marginBottom: 5, color: "#222" }}>
                          <span style={{ color: dept.color, fontSize: 9, marginTop: 3 }}>◆</span> {d}
                        </div>
                      ))}
                    </div>
                  )}
                  <div style={{ marginTop: 8, fontSize: 10, fontFamily: "Arial", color: open ? dept.color : "#888", textAlign: "right" }}>
                    {open ? "Click to collapse ▲" : "Click for duties ▼"}
                  </div>
                </div>
              );
            })}
          </div>
        </>}

        {/* ══════════ SHIFTS ══════════ */}
        {tab === "Shifts" && <>
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            {shifts.map((s, i) => (
              <button key={s.name} onClick={() => setActiveShift(i)} style={{
                background: activeShift === i ? s.color : "rgba(255,255,255,0.07)",
                border: activeShift === i ? "none" : "1px solid rgba(255,255,255,0.15)",
                borderRadius: 10, padding: "10px 22px", color: "#fff",
                fontSize: 14, cursor: "pointer", fontFamily: "Arial",
                fontWeight: activeShift === i ? "bold" : "normal",
                boxShadow: activeShift === i ? `0 4px 16px ${s.color}66` : "none",
              }}>{s.icon} {s.name}</button>
            ))}
          </div>

          {(() => {
            const s = shifts[activeShift];
            return (
              <div style={{ ...sectionStyle, borderColor: s.color + "55" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                  <div style={{ fontSize: 36 }}>{s.icon}</div>
                  <div>
                    <div style={{ fontSize: 20, fontWeight: "bold" }}>{s.name}</div>
                    <div style={{ fontSize: 14, color: s.color, fontFamily: "Arial", fontWeight: "bold" }}>{s.time}</div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(255px,1fr))", gap: 10 }}>
                  {s.staff.map((st, i) => (
                    <div key={i} style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${s.color}44`, borderRadius: 12, padding: "13px 15px" }}>
                      <div style={{ fontSize: 13, fontWeight: "bold", color: s.color, fontFamily: "Arial", marginBottom: 4 }}>{st.dept}</div>
                      <div style={{ fontSize: 12, fontFamily: "Arial", color: "#ddd", lineHeight: 1.5 }}>{st.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Weekly grid */}
          <div style={sectionStyle}>
            <h2 style={headStyle}>Weekly Shift Schedule</h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "Arial", fontSize: 12 }}>
                <thead>
                  <tr>
                    <th style={{ padding: "10px 14px", textAlign: "left", color: "#f0c040", background: "rgba(0,0,0,0.3)" }}>Department</th>
                    {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => (
                      <th key={d} style={{ padding: "10px 8px", textAlign: "center", color: "#f0c040", background: "rgba(0,0,0,0.3)" }}>{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { dept: "🥩 Meat (FT ×4)", row: ["M+A","M+A","M+A","M+A","M+A","M+A","M"] },
                    { dept: "🥩 Meat (PT ×4)", row: ["A","A","OFF","A","A","M+A","M+A"] },
                    { dept: "📦 Shelving ×4", row: ["M+A","M+A","M+A","M+A","M+A","M+A","M"] },
                    { dept: "💳 Cashiers ×6", row: ["M+A","M+A","M+A","M+A","M+A","M+A","M+A"] },
                    { dept: "📋 Invoices ×2", row: ["M","M","M","M","M","M","OFF"] },
                    { dept: "🛍️ Purchasing ×2", row: ["M","M","M","M","M","OFF","OFF"] },
                    { dept: "🔧 Parching+Help", row: ["M","M","M","M","M","M","OFF"] },
                  ].map((row, ri) => (
                    <tr key={ri} style={{ background: ri % 2 === 0 ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)" }}>
                      <td style={{ padding: "9px 14px", color: "#ddd", fontWeight: "bold", whiteSpace: "nowrap" }}>{row.dept}</td>
                      {row.row.map((sh, si) => (
                        <td key={si} style={{ padding: "9px 6px", textAlign: "center" }}>
                          <span style={{
                            background: sh === "OFF" ? "rgba(255,255,255,0.04)" : sh === "M+A" ? "#27ae60" : sh === "M" ? "#e67e22" : "#2980b9",
                            color: sh === "OFF" ? "#555" : "#fff",
                            borderRadius: 5, padding: "3px 7px", fontSize: 10,
                            fontWeight: sh !== "OFF" ? "bold" : "normal",
                          }}>{sh}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ display: "flex", gap: 14, marginTop: 12, flexWrap: "wrap" }}>
                {[["M","Morning 6AM–2PM","#e67e22"],["A","Afternoon 2PM–10PM","#2980b9"],["M+A","Both Shifts","#27ae60"],["OFF","Day Off","#555"]].map(([code, label, color]) => (
                  <div key={code} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontFamily: "Arial", color: "#bbb" }}>
                    <span style={{ background: color, color: "#fff", borderRadius: 4, padding: "2px 7px", fontSize: 10, fontWeight: "bold" }}>{code}</span> {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>}

        {/* ══════════ CHECKLISTS ══════════ */}
        {tab === "Checklists" && <>
          {/* Selector */}
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            {Object.entries(checklistData).map(([key, cl]) => {
              const { done, total } = listProgress(key);
              return (
                <button key={key} onClick={() => setActiveChecklist(key)} style={{
                  background: activeChecklist === key ? cl.color : "rgba(255,255,255,0.07)",
                  border: activeChecklist === key ? "none" : "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 10, padding: "10px 18px", color: "#fff",
                  fontSize: 13, cursor: "pointer", fontFamily: "Arial",
                  fontWeight: activeChecklist === key ? "bold" : "normal",
                  boxShadow: activeChecklist === key ? `0 4px 14px ${cl.color}66` : "none",
                }}>
                  {cl.icon} {cl.label}
                  <span style={{ marginLeft: 8, fontSize: 11, opacity: 0.85 }}>{done}/{total}</span>
                </button>
              );
            })}
          </div>

          {(() => {
            const cl = checklistData[activeChecklist];
            const { done, total } = listProgress(activeChecklist);
            const pct = Math.round((done / total) * 100);
            return (
              <div style={{ ...sectionStyle, borderColor: cl.color + "55" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 20, fontWeight: "bold" }}>{cl.icon} {cl.label}</div>
                    <div style={{ fontSize: 12, color: "#aaa", fontFamily: "Arial", marginTop: 3 }}>{done} of {total} tasks completed</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 30, fontWeight: "bold", color: pct === 100 ? "#27ae60" : cl.color }}>{pct}%</div>
                    {pct === 100 && <div style={{ fontSize: 11, color: "#27ae60", fontFamily: "Arial" }}>✅ All tasks done!</div>}
                  </div>
                </div>

                {/* Progress bar */}
                <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 8, height: 8, marginBottom: 18 }}>
                  <div style={{
                    background: pct === 100 ? "#27ae60" : cl.color,
                    borderRadius: 8, height: "100%",
                    width: `${pct}%`, transition: "width 0.4s ease",
                  }} />
                </div>

                {/* Items */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {cl.items.map((item, i) => {
                    const ticked = !!checked[`${activeChecklist}-${i}`];
                    return (
                      <div key={i} onClick={() => toggleCheck(activeChecklist, i)} style={{
                        display: "flex", alignItems: "center", gap: 12,
                        background: ticked ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.07)",
                        border: `1px solid ${ticked ? cl.color + "44" : "rgba(255,255,255,0.1)"}`,
                        borderRadius: 10, padding: "11px 15px", cursor: "pointer",
                        transition: "all 0.2s", opacity: ticked ? 0.6 : 1,
                      }}>
                        <div style={{
                          width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                          border: `2px solid ${ticked ? cl.color : "rgba(255,255,255,0.25)"}`,
                          background: ticked ? cl.color : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.2s",
                        }}>
                          {ticked && <span style={{ color: "#fff", fontSize: 13, fontWeight: "bold" }}>✓</span>}
                        </div>
                        <span style={{
                          fontSize: 13, fontFamily: "Arial",
                          textDecoration: ticked ? "line-through" : "none",
                          color: ticked ? "#888" : "#eee",
                        }}>{item}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Reset */}
                <div style={{ marginTop: 16, textAlign: "right" }}>
                  <button onClick={() => {
                    const keys = cl.items.map((_, i) => `${activeChecklist}-${i}`);
                    setChecked(prev => { const next = { ...prev }; keys.forEach(k => delete next[k]); return next; });
                  }} style={{
                    background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 8, padding: "7px 18px", color: "#aaa", fontSize: 12,
                    cursor: "pointer", fontFamily: "Arial",
                  }}>↺ Reset Checklist</button>
                </div>
              </div>
            );
          })()}
        </>}

        <div style={{ textAlign: "center", fontSize: 10, color: "#555", fontFamily: "Arial", letterSpacing: 1, marginTop: 8 }}>
          {TOTAL} EMPLOYEES · {FT} FULL-TIME · {PT} PART-TIME · 6 DEPARTMENTS
        </div>
      </div>
    </div>
  );
}
