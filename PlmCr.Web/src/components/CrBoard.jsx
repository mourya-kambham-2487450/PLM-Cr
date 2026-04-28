export default function CrBoard({ changeRequests, onStatusChange }) {
    const columns = [
        { status: "Open", next: "In Progress", color: "#10b981", border: "rgba(16,185,129,0.3)", bg: "#f0fdf4" },
        { status: "In Progress", next: "Closed", color: "#f59e0b", border: "rgba(245,158,11,0.3)", bg: "#fffbeb" },
        { status: "Closed", next: null, color: "#6366f1", border: "rgba(99,102,241,0.3)", bg: "#eef2ff" },
    ];

    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
            {columns.map(col => {
                const items = (Array.isArray(changeRequests) ? changeRequests : []).filter(cr=>cr.status===col.status);
                return (
                    <div key={col.status} style={{ background: "#ffffff", border: `1px solid ${col.border}`, borderRadius: 12, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                        <div style={{ padding: "1rem 1.25rem", borderBottom: `1px solid ${col.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <span style={{ width: 10, height: 10, borderRadius: "50%", background: col.color, display: "inline-block", boxShadow: `0 0 8px ${col.color}` }} />
                                <span style={{ fontWeight: 700, fontSize: "0.9rem", color: col.color }}>{col.status}</span>
                            </div>
                            <span style={{ background: col.border, color: col.color, borderRadius: 999, padding: "0.1rem 0.6rem", fontSize: "0.75rem", fontWeight: 700 }}>{items.length}</span>
                        </div>
                        <div style={{ padding: "0.75rem", display: "flex", flexDirection: "column", gap: "0.6rem", minHeight: 200 }}>
                            {items.length === 0 ? (
                                <div style={{ textAlign: "center", color: "#7b82a0", fontSize: "0.8rem", padding: "2rem" }}>No items</div>
                            ) : items.map(cr => (
                                <div key={cr.id} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, padding: "0.875rem", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                                        <div>
                                            <span style={{ fontSize: "0.65rem", color: "#94a3b8", fontFamily: "monospace" }}>CR-{String(cr.id).padStart(4, "0")}</span>
                                            <p style={{ fontSize: "0.875rem", fontWeight: 500, marginTop: "0.2rem", color: "#1e293b" }}>{cr.title}</p>
                                        </div>
                                        {col.next && (
                                            <button onClick={() => onStatusChange(cr.id, col.next)} style={{ background: "none", border: `1px solid ${col.color}`, color: col.color, borderRadius: 6, padding: "0.25rem 0.6rem", fontSize: "0.7rem", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}>
                                                → {col.next}
                                            </button>
                                        )}
                                    </div>
                                    {cr.traceLinks?.length > 0 && <div style={{ marginTop: "0.5rem", fontSize: "0.7rem", color: "#7b82a0" }}>🔗 {cr.traceLinks.length} trace link(s)</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
