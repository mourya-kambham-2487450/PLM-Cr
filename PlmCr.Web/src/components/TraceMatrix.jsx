export default function TraceMatrix({ links}) {
    const safeLinks = Array.isArray(links) ? links : [];
    if (!safeLinks.length) return <div style={{ textAlign: "center", color: "#94a3b8", padding: "3rem" }}>No trace links</div>;

    
    const statusColor = { "Open": "#10b981", "In Progress": "#f59e0b", "Closed": "#6366f1" };
    const statusBg = { "Open": "#f0fdf4", "In Progress": "#fffbeb", "Closed": "#eef2ff" };

    return (
        <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
                <colgroup>
                    <col style={{ width: "5%" }} />
                    <col style={{ width: "35%" }} />
                    <col style={{ width: "20%" }} />
                    <col style={{ width: "20%" }} />
                    <col style={{ width: "20%" }} />
                </colgroup>
                <thead>
                    <tr style={{ background: "f8fafc", borderBottom: "2px solid #e2e8f0" }}>
                        {["#", "Change Request Title", "Status", "Artifact Ref", "Artifact Type"].map(h => (
                            <th key={h} style={{ padding: "0.875rem 1.25rem", textAlign: "center", color: "#475569", fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {safeLinks.map((link, i) => {
                        const status = link.changeRequestStatus || "Unknown";
                        const color = statusColor[status] || "#94a3b8";
                        const bg = statusBg[status] || "f8fafc";
                        return (
                            <tr key={`${link.changeRequestId}-${link.artifactId}-${i}`}
                                style={{ borderBottom: "1px solid #f1f5f9", transition: "background 0.15s"}}
                                onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                                <td style={{ padding: "0.875rem 1.25rem", color: "#94a3b8", fontSize: "0.75rem", width: "50px"}}>{i + 1}</td>
                                <td style={{ padding: "0.875rem 1.25rem", color: "#1e293b", fontWeight: 500 }}>
                                    {link.changeRequestTitle || "-" }
                                </td>
                                <td style={{ padding: "0.875rem 1.25rem" }}>
                                    <span style={{
                                        color, background: bg,
                                        border: `1px solid ${color}`,
                                        borderRadius: 999, padding: "0.2rem 0.7rem",
                                        fontSize: "0.72rem", fontWeight: 600,
                                    } }>
                                        {status}
                                    </span>
                                </td>
                                <td style={{ padding: "0.875rem 1.25rem", color: "#1e293b", fontWeight: 500 }}>{link.artifactRef || "-"}</td>
                                <td style={{ padding: "0.875rem 1.25rem", color: "#64748b"}}>{link.artifactType || "-"}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            <div style={{ padding: "0.75rem 1rem", color: "#94a3b8", fontSize: "0.75rem", borderTop: "1px solid #e2e8f0", background: "#f8fafc" }}>{safeLinks.length} trace link(s) total</div>
        </div>
    );
}
