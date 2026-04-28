import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { getArtifacts } from "../services/changeRequests";
export default function CrForm({ onSubmit }) {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
    const [artifacts, setArtifacts] = useState([]);
    const [selectedArtifacts, setSelectedArtifacts] = useState([]);
    useEffect(() => {
        getArtifacts().then(setArtifacts);
    }, []);
    const toggleArtifact = (id) => {
        setSelectedArtifacts(prev =>
            prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
        );
    };
    const submit = async (data) => {
        await onSubmit({ ...data, artifactIds: selectedArtifacts });
        reset();
        setSelectedArtifacts([]);
    };
    const inp = (err) => ({
        width: "100%",
        background: "#f8fafc",
        border: `1px solid ${err ? "#ef4444" : "#e2e8f0"}`,
        borderRadius: 8,
        padding: "0.75rem 1rem",
        color: "#1e293b",
        fontSize: "0.9rem",
        fontFamily: "inherit",
        outline: "none"
    });
    return (
        <form onSubmit={handleSubmit(submit)} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "0.4rem" }}>TITLE *</label>
                <input {...register("title", { required: "Required" })} placeholder="e.g. Update authentication flow" style={inp(errors.title)} />
                {errors.title && <p style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.3rem" }}>{errors.title.message}</p>}
            </div>
            <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "0.4rem" }}>STATUS *</label>
                <select {...register("status", { required: "Required" })} style={{ ...inp(errors.status), cursor: "pointer" }}>
                    <option value="">Select status...</option>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                </select>
                {errors.status && <p style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.3rem" }}>{errors.status.message}</p>}
            </div>
            <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "#64748b", display: "block", marginBottom: "0.6rem" }}>
                    LINK ARTIFACTS <span style={{ color: "#94a3b8", fontWeight: 400 }}>(optional)</span>
                </label>
                <div style={{ maxHeight: 160, overflowY: "auto", border: "1px solid #e2e8f0", borderRadius: 8, padding: "0.5rem" }}>
                    {artifacts.length === 0 ? (
                        <p style={{ color: "#94a3b8", fontSize: "0.8rem", padding: "0.5rem" }}>No artifacts available</p>
                    ) : artifacts.map(a => (
                        <div key={a.id}
                            onClick={() => toggleArtifact(a.id)}
                            style={{
                                display: "flex", alignItems: "center", gap: "0.6rem",
                                padding: "0.5rem 0.75rem", borderRadius: 6, cursor: "pointer",
                                background: selectedArtifacts.includes(a.id) ? "#eef2ff" : "transparent",
                                marginBottom: "0.2rem",
                            }}
                        >
                            <div style={{
                                width: 16, height: 16, borderRadius: 4,
                                border: `2px solid ${selectedArtifacts.includes(a.id) ? "#6366f1" : "#cbd5e1"}`,
                                background: selectedArtifacts.includes(a.id) ? "#6366f1" : "transparent",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                flexShrink: 0,
                            }}>
                                {selectedArtifacts.includes(a.id) && <span style={{ color: "#fff", fontSize: 10 }}>✓</span>}
                            </div>
                            <span style={{ fontSize: "0.85rem", color: "#6366f1", fontWeight: 600, fontFamily: "monospace" }}>{a.ref}</span>
                            <span style={{ fontSize: "0.75rem", color: "#94a3b8", marginLeft: "auto" }}>{a.type}</span>
                        </div>
                    ))}
                </div>
                {selectedArtifacts.length > 0 && (
                    <p style={{ color: "#6366f1", fontSize: "0.75rem", marginTop: "0.3rem" }}>
                        {selectedArtifacts.length} artifact(s) selected
                    </p>
                )}
            </div>
            <button type="submit" disabled={isSubmitting} style={{
                background: isSubmitting ? "#e2e8f0" : "#6366f1",
                color: isSubmitting ? "#94a3b8" : "#fff",
                border: "none", borderRadius: 8, padding: "0.75rem",
                fontWeight: 700, fontSize: "0.9rem", fontFamily: "inherit",
                cursor: isSubmitting ? "not-allowed" : "pointer"
            }}>
                {isSubmitting ? "Saving..." : "Create Change Request"}
            </button>
        </form>
    );
}