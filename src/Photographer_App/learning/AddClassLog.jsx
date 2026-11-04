import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn } from "../shell/mobileStyles";

function AddClassLog() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ title: "", description: "", link: "", startDate: "", endDate: "", present: false });
    const [isSaving, setIsSaving] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const payload = new FormData();
            payload.append("title", form.title);
            payload.append("description", form.description);
            payload.append("link", form.link);
            payload.append("start_date", form.startDate);
            if (!form.present) payload.append("end_date", form.endDate);
            payload.append("present", form.present ? "1" : "0");
            await apiClient.post("/member-admin/profile/class-logs", payload, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(-1);
        } catch (error) {
            console.error("Add class log error:", error);
            alert(error.response?.data?.message || "Unable to save class log.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Add New Class Log" />
            <div style={{ padding: "0 20px" }}>
                <label style={labelStyle}>Title</label>
                <input type="text" placeholder="Text here..." value={form.title} onChange={(e) => update("title", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Description</label>
                <textarea rows={4} placeholder="Text here..." value={form.description} onChange={(e) => update("description", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Link</label>
                <input type="text" placeholder="Text here..." value={form.link} onChange={(e) => update("link", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Start Date</label>
                <input type="date" value={form.startDate} onChange={(e) => update("startDate", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>End Date</label>
                <input type="date" value={form.endDate} disabled={form.present} onChange={(e) => update("endDate", e.target.value)} style={inputStyle} />
                <label style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "14px", fontSize: "13px" }}>
                    <input type="checkbox" checked={form.present} onChange={(e) => update("present", e.target.checked)} /> This class in still in progress
                </label>
                <div style={{ margin: "30px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default AddClassLog;
