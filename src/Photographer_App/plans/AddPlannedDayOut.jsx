import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn } from "../shell/mobileStyles";

function AddPlannedDayOut() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ title: "", description: "", plannedDate: "", photographyDescription: "", location: "" });
    const [isSaving, setIsSaving] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await apiClient.post("/planned-day-outs", {
                title: form.title,
                description: form.description,
                planned_date: form.plannedDate,
                photography_description: form.photographyDescription,
                location: form.location,
                status: "upcoming",
            });
            navigate(-1);
        } catch (error) {
            console.error("Add planned day out error:", error);
            alert(error.response?.data?.message || "Unable to save plan.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="My Planned Day out" />
            <div style={{ padding: "0 20px" }}>
                <label style={{ ...labelStyle, marginTop: 0 }}>Title</label>
                <input type="text" placeholder="Text here..." value={form.title} onChange={(e) => update("title", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Description</label>
                <textarea rows={3} placeholder="Text here..." value={form.description} onChange={(e) => update("description", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Event Date</label>
                <input type="date" value={form.plannedDate} onChange={(e) => update("plannedDate", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Photography description</label>
                <textarea rows={3} placeholder="Text here..." value={form.photographyDescription} onChange={(e) => update("photographyDescription", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Location</label>
                <input type="text" placeholder="Text here..." value={form.location} onChange={(e) => update("location", e.target.value)} style={inputStyle} />
                <div style={{ margin: "30px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default AddPlannedDayOut;
