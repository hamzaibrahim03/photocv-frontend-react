import { useEffect, useState } from "react";
import { useParams } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, inputStyle } from "../shell/mobileStyles";

function formatDate(date) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function PracticeLogDetail() {
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [log, setLog] = useState(null);
    const [noteText, setNoteText] = useState("");

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get(`/member-admin/practice-logs/${id}`);
                setLog(response.data?.data || response.data || null);
            } catch (error) {
                console.error("Practice log detail error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        if (id) load();
    }, [id]);

    const handleAddNote = async () => {
        if (!noteText.trim()) return;
        try {
            await apiClient.post(`/member-admin/practice-logs/${id}/notes`, { note: noteText.trim() });
            setLog((prev) => ({ ...prev, notes_list: [{ note: noteText.trim(), created_at: new Date().toISOString() }, ...(prev?.notes_list || [])] }));
            setNoteText("");
        } catch (error) {
            console.error("Add note error:", error);
        }
    };

    if (isLoading) return <Loader show={true} />;
    if (!log) return <div style={page}><BackHeader title="Practice Log" /><p style={{ padding: "20px", color: "#999" }}>Not found.</p></div>;

    return (
        <div style={page}>
            <BackHeader title={log.title} />
            <div style={{ padding: "0 20px" }}>
                <div style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", marginBottom: "16px" }}>
                    <small style={{ color: colors.accent, fontWeight: 600 }}>Description</small>
                    <p style={{ fontSize: "13px", margin: "6px 0 10px" }}>{log.description}</p>
                    {log.file_url && (
                        <>
                            <small style={{ color: colors.accent, fontWeight: 600 }}>Link</small>
                            <div style={{ fontSize: "12px", color: colors.accent, marginTop: "4px" }}><i className="fa-solid fa-link"></i> {log.file_url}</div>
                        </>
                    )}
                </div>

                <small style={{ color: colors.accent, fontWeight: 600 }}>Notes</small>
                <div style={{ background: "#fff", borderRadius: "10px", border: `1px solid ${colors.border}`, padding: "10px", margin: "8px 0 16px" }}>
                    <textarea rows={3} placeholder="Text here..." value={noteText} onChange={(e) => setNoteText(e.target.value)} style={{ ...inputStyle, border: "none", padding: 0 }} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px", borderTop: `1px solid ${colors.border}`, paddingTop: "8px" }}>
                        <div style={{ display: "flex", gap: "14px", color: "#999" }}>
                            <i className="fa-regular fa-image"></i>
                            <i className="fa-solid fa-paperclip"></i>
                            <i className="fa-solid fa-link"></i>
                        </div>
                        <button type="button" onClick={handleAddNote} style={{ background: colors.dark, color: "#fff", border: "none", borderRadius: "16px", padding: "6px 18px", fontSize: "13px" }}>Add</button>
                    </div>
                </div>

                {(log.notes_list || []).map((n, i) => (
                    <div key={i} style={{ background: "#faf6f2", borderRadius: "10px", padding: "14px", marginBottom: "10px" }}>
                        <small style={{ color: colors.accent }}>{formatDate(n.created_at)}</small>
                        <hr style={{ border: "none", borderTop: `1px solid ${colors.border}`, margin: "6px 0" }} />
                        <p style={{ fontSize: "13px", margin: 0 }}>{n.note}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PracticeLogDetail;
