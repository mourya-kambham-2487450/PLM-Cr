import { useState, useEffect } from "react";
import CrBoard from "./components/CrBoard";
import CrForm from "./components/CrForm";
import ArtifactChart from "./components/ArtifactChart";
import TraceMatrix from "./components/TraceMatrix";
import { getChangeRequests, createChangeRequest, updateChangeRequestStatus, getStatusCounts, getTopArtifacts, getTraceLinks, createTraceLink } from "./services/changeRequests";

async function fetchAll(setChangeRequests, setStatusCounts, setChartData, setTraceLinks, setLoading) {
    setLoading(true);
    try {
        const [crs, counts, topArtifacts, links] = await Promise.all([
            getChangeRequests(),
            getStatusCounts(),
            getTopArtifacts(3),
            getTraceLinks(),
        ]);
        setChangeRequests(crs);
        setStatusCounts(counts);
        setChartData(topArtifacts);
        setTraceLinks(links);
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
}

export default function App() {
  const [changeRequests, setChangeRequests] = useState([]);
  const [traceLinks, setTraceLinks] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [statusCounts, setStatusCounts] = useState({});
  const [activeTab, setActiveTab] = useState("board");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

    const refresh = () => fetchAll(setChangeRequests, setStatusCounts, setChartData, setTraceLinks, setLoading);

    useEffect(() => {
        fetchAll(setChangeRequests, setStatusCounts, setChartData, setTraceLinks, setLoading);
    }, []);

    const handleCreate = async (data) => {
        const { artifactIds, ...crData } = data;
        const newCr = await createChangeRequest(crData);
        if (artifactIds && artifactIds.length > 0 && newCr?.id) {
            await Promise.all(
                artifactIds.map(artifactId => createTraceLink(newCr.id, artifactId))
            );
        }
        setShowForm(false);
        refresh();
    };

  const handleStatusChange = async (id, newStatus) => {
    await updateChangeRequestStatus(id, newStatus);
    refresh();
  };

  const tabs = [
    { id: "board", label: "Kanban Board", icon: "⬛" },
    { id: "chart", label: "Artifact Chart", icon: "📊" },
    { id: "matrix", label: "Trace Matrix", icon: "🔗" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4ff", color: "#1e293b", fontFamily: "DM Sans, sans-serif" }}>
      <header style={{ background: "#ffffff", borderBottom: "1px solid #e2e8f0", padding: "0 2rem", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", height: 70, display: "flex", alignItems: "center", gap: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontSize: "1.8rem" }}>⚙</span>
            <div>
                          <h1 style={{ fontFamily: "DM Mono, monospace", fontSize: "1.1rem", fontWeight: 700, color: "#6366f1", letterSpacing: "0.02em" }}>PLM Change Request</h1>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", marginLeft: "auto" }}>
            {Object.entries(statusCounts || {}).map(([status, count]) => {
              const colors = { "Open": "#34d399", "In Progress": "#f59e0b", "Closed": "#6366f1" };
              const c = colors[status] || "#7b82a0";
              return (
                <div key={status} style={{ display: "flex", alignItems: "center", gap: "0.4rem", padding: "0.3rem 0.8rem", borderRadius: 999, border: `1px solid ${c}`, color: c, fontSize: "0.78rem", fontWeight: 600 }}>
                  <span style={{ fontSize: "1rem", fontWeight: 700 }}>{count}</span> {status}
                </div>
              );
            })}
          </div>
          <button onClick={() => setShowForm(true)} style={{ background: "#6366f1", color: "#ffffff", border: "none", borderRadius: 8, padding: "0.5rem 1.2rem", fontWeight: 700, cursor: "pointer" }}>
            + New CR
          </button>
        </div>
      </header>

      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }} onClick={() => setShowForm(false)}>
          <div style={{ background: "#1a1d27", border: "1px solid #2e3248", borderRadius: 12, padding: "2rem", width: "100%", maxWidth: 480 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "1.1rem", fontWeight: 700 }}>Create Change Request</h2>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", color: "#7b82a0", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
            </div>
            <CrForm onSubmit={handleCreate} />
          </div>
        </div>
      )}

          <nav style={{ background: "#1a1d27", borderBottom: "1px solid #2e3248", display: "flex", padding: "0 2rem", position: "sticky", top: 70, zIndex: 99 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ background: "none", border: "none", borderBottom: activeTab === t.id ? "2px solid #6366f1" : "2px solid transparent", color: activeTab === t.id ? "#6366f1" : "#7b82a0", padding: "1rem 1.25rem", fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", fontWeight: 500, cursor: "pointer" }}>
            {t.icon} {t.label}
          </button>
        ))}
      </nav>

      <main style={{ flex: 1, padding: "2rem", maxWidth: 1400, margin: "0 auto", width: "100%" }}>
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", padding: "4rem", color: "#7b82a0" }}>
            <div style={{ width: 36, height: 36, border: "3px solid #2e3248", borderTopColor: "#6366f1", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            <p>Loading...</p>
          </div>
        ) : (
          <>
                          {activeTab === "board" && <CrBoard changeRequests={changeRequests} onStatusChange={handleStatusChange} />}
                          {activeTab === "chart" && <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: "1.5rem", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}><h2 style={{ marginBottom: "1.5rem", fontSize: "1.1rem", fontWeight: 700, color: "#1e29eb" }}>Top Artifacts</h2><ArtifactChart data={chartData} /></div>}
                          {activeTab === "matrix" && <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: "1.5rem" }}><h2 style={{ marginBottom: "1.5rem", fontSize: "1.1rem", fontWeight: 700, color: "#1e29eb", textAlign: "center" }}>Traceability Matrix</h2><TraceMatrix links={traceLinks} /></div>}
          </>
        )}
      </main>
          <style>
              {`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
