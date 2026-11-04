import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn, colors } from "../shell/mobileStyles";

function AddPlannedLocation() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ title: "", location: "", description: "" });
    const [preview, setPreview] = useState("");
    const [file, setFile] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleUpload = (e) => {
        const f = e.target.files?.[0];
        if (f) {
            setPreview(URL.createObjectURL(f));
            setFile(f);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const payload = new FormData();
            payload.append("title", form.title);
            payload.append("location", form.location);
            payload.append("description", form.description);
            if (file) payload.append("feature_image", file);
            await apiClient.post("/planned-locations", payload, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(-1);
        } catch (error) {
            console.error("Add planned location error:", error);
            alert(error.response?.data?.message || "Unable to save location.");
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
                <label style={labelStyle}>Location</label>
                <input type="text" placeholder="Text here..." value={form.location} onChange={(e) => update("location", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Description</label>
                <textarea rows={4} placeholder="Text here..." value={form.description} onChange={(e) => update("description", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Upload Image</label>
                <label style={{ display: "flex", flexDirection: "column", alignItems: "center", border: `1px dashed ${colors.border}`, borderRadius: "10px", padding: "26px", cursor: "pointer" }}>
                    {preview ? <img src={preview} alt="" style={{ width: "100%", borderRadius: "8px" }} /> : <>
                        <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: "22px", color: colors.accent }}></i>
                        <span style={{ color: colors.tan, marginTop: "6px", fontSize: "13px" }}>Drag image to upload or</span>
                        <span style={{ background: colors.accent, color: "#fff", borderRadius: "16px", padding: "6px 18px", marginTop: "8px", fontSize: "13px" }}>Browse Image</span>
                    </>}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleUpload} />
                </label>
                <div style={{ margin: "30px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default AddPlannedLocation;
