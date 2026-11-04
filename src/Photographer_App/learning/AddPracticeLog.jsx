import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn } from "../shell/mobileStyles";

function AddPracticeLog() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ title: "", description: "", link: "" });
    const [isSaving, setIsSaving] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const payload = new FormData();
            payload.append("title", form.title);
            payload.append("description", form.description);
            payload.append("type", "document");
            payload.append("file_url", form.link);
            await apiClient.post("/member-admin/practice-logs", payload, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(-1);
        } catch (error) {
            console.error("Add practice log error:", error);
            alert(error.response?.data?.message || "Unable to save practice log.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Create New Practice Log" />
            <div style={{ padding: "0 20px" }}>
                <label style={labelStyle}>Title</label>
                <input type="text" placeholder="Text here..." value={form.title} onChange={(e) => update("title", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Description</label>
                <textarea rows={5} placeholder="Text here..." value={form.description} onChange={(e) => update("description", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Link</label>
                <input type="text" placeholder="Text here..." value={form.link} onChange={(e) => update("link", e.target.value)} style={inputStyle} />
                <div style={{ margin: "40px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default AddPracticeLog;
