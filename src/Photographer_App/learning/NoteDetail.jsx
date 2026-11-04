import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import { page, colors, inputStyle } from "../shell/mobileStyles";

function formatDate(date) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", { weekday: "long", day: "2-digit", month: "long", year: "numeric" });
}

function NoteDetail() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [note, setNote] = useState(null);
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState("");

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get(`/cheat-sheets/${id}`);
                const data = response.data?.data || response.data;
                setNote(data);
                setDraft(data?.description || "");
            } catch (error) {
                console.error("Note load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        if (id) load();
    }, [id]);

    const handleSave = async () => {
        try {
            await apiClient.post(`/cheat-sheets/${id}`, { description: draft, title: note.title });
            setNote((prev) => ({ ...prev, description: draft }));
            setEditing(false);
        } catch (error) {
            console.error("Note save error:", error);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Delete this note?")) return;
        try {
            await apiClient.delete(`/cheat-sheets/${id}`);
            navigate(-1);
        } catch (error) {
            console.error("Note delete error:", error);
        }
    };

    if (isLoading) return <Loader show={true} />;
    if (!note) return <div style={page}><p style={{ padding: "20px", color: "#999" }}>Note not found.</p></div>;

    return (
        <div style={page}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 20px" }}>
                <button type="button" onClick={() => (editing ? setEditing(false) : navigate(-1))} style={{ background: "none", border: "none", fontSize: "20px", color: colors.text }}>
                    <i className="fa-solid fa-arrow-left"></i>
                </button>
                <div style={{ display: "flex", gap: "16px", color: colors.text }}>
                    {editing ? (
                        <>
                            <button type="button" onClick={handleSave} style={{ background: "none", border: "none", color: colors.text }}><i className="fa-solid fa-check"></i></button>
                            <button type="button" onClick={() => setEditing(false)} style={{ background: "none", border: "none", color: colors.text }}><i className="fa-solid fa-xmark"></i></button>
                        </>
                    ) : (
                        <>
                            <button type="button" onClick={() => setEditing(true)} style={{ background: "none", border: "none", color: colors.text }}><i className="fa-regular fa-pen-to-square"></i></button>
                            <button type="button" style={{ background: "none", border: "none", color: colors.text }}><i className="fa-solid fa-share-nodes"></i></button>
                            <button type="button" onClick={handleDelete} style={{ background: "none", border: "none", color: colors.text }}><i className="fa-regular fa-trash-can"></i></button>
                        </>
                    )}
                </div>
            </div>
            <div style={{ padding: "0 20px" }}>
                <div style={{ color: "#999", fontSize: "13px", marginBottom: "10px" }}><i className="fa-regular fa-calendar"></i> {formatDate(note.updated_at)}</div>
                <h3 style={{ color: colors.text, margin: "0 0 14px" }}>{note.title}</h3>
                {editing ? (
                    <textarea rows={14} value={draft} onChange={(e) => setDraft(e.target.value)} style={{ ...inputStyle, border: "none", color: "#555", lineHeight: 1.7 }} />
                ) : (
                    <p style={{ color: "#555", lineHeight: 1.7 }}>{note.description}</p>
                )}
            </div>
        </div>
    );
}

export default NoteDetail;
