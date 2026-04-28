import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from "recharts";

const colors = ["#00d4ff", "#34d399", "#f59e0b", "#6366f1", "#f87171", "#a78bfa", "#fb923c", "#38bdf8", "#e879f9", "#4ade80"];

export default function ArtifactChart({ data }) {
    const safeData = Array.isArray(data) ? data : [];
    if (!safeData.length) return <div style={{ textAlign: "center", color: "#7b82a0", padding: "3rem" }}>No data</div>;

    const formatted = safeData.map(d => ({
        ...d,
        label: d.artifactRef || `ART-${String(d.artifactId).padStart(4, "0")}`,
    }));

    return (
        <div>
            <p style={{ color: "#64748b", fontSize: "0.85rem", marginBottom: "1rem" }}>
                Showing top {formatted.length} artifacts by number of linked change requests
            </p>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={formatted} margin={{ top: 20, right: 30, left: 0, bottom: 80 }}>
                    <XAxis dataKey="label" tick={{ fill: "#475569", fontSize: 12, fontWeight: 500 }} axisLine={{ stroke: "#e2e8f0" }} tickLine={false} angle={0} textAnchor="end" interval={0} />
                    <YAxis tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} label={{value: "CR Count", angle: -90, position: "insideLeft", fill: "#94a3b8", fontSize: 12}} />
                    <Tooltip contentStyle={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} labelStyle={{ color: "#1e293b", fontWeight: 600 }} itemStyle={{ color: "#6366f1" }} formatter={(value) => [value + " " + "Change Requests"]} cursor={{ fill: "rgba(99,102,241,0.05)" }} />
                    <Bar dataKey="changeRequestCount" radius={[6, 6, 0, 0]}>
                        <LabelList dataKey="changeRequestCount" position="top" style={{ fill: "#475569", fontSize: 11}} />
                        {formatted.map((_, i) => (
                            <Cell key={i} fill={colors[i % colors.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
