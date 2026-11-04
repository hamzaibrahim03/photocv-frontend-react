import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn, colors } from "../shell/mobileStyles";

function UploadCompetitionEntries() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [entries, setEntries] = useState([{ title: "", file: null, preview: "" }]);
    const [isSaving, setIsSaving] = useState(false);

    const updateEntry = (index, key, value) => {
        setEntries((prev) => prev.map((e, i) => (i === index ? { ...e, [key]: value } : e)));
    };

    const handleUpload = (index, e) => {
        const file = e.target.files?.[0];
        if (file) {
            updateEntry(index, "file", file);
            updateEntry(index, "preview", URL.createObjectURL(file));
        }
    };

    const addEntry = () => {
        if (entries.length >= 2) return;
        setEntries((prev) => [...prev, { title: "", file: null, preview: "" }]);
    };

    const handleSubmit = async () => {
        setIsSaving(true);
        try {
            const joinRes = await apiClient.post("/join-competition", { comp_id: Number(id) });
            const memberCompId = joinRes.data?.data?.id || joinRes.data?.data?.member_comp_id;
            const payload = new FormData();
            payload.append("member_comp_id", memberCompId);
            payload.append("entry_type", "digital");
            entries.filter((e) => e.file).forEach((e) => {
                payload.append("entry_images[]", e.file);
                payload.append("entry_image_titles[]", e.title.trim());
            });
            await apiClient.post("/submit-competition-entry", payload, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(`/photographer-app/competitions/${id}`);
        } catch (error) {
            console.error("Submit entries error:", error);
            alert(error.response?.data?.message || "Unable to submit entries.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Upload Entries" />
            <div style={{ padding: "0 20px" }}>
                <small style={{ color: "#999" }}>Maximum 2 images allowed per entry</small>
                {entries.map((entry, index) => (
                    <div key={index} style={{ background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", borderRadius: "12px", padding: "16px", marginTop: "14px" }}>
                        <strong style={{ color: colors.text }}>Entry {index + 1}</strong>
                        <label style={labelStyle}>Title</label>
                        <input type="text" placeholder="Text here..." value={entry.title} onChange={(e) => updateEntry(index, "title", e.target.value)} style={inputStyle} />
                        <label style={labelStyle}>Upload Image</label>
                        <label style={{ display: "flex", flexDirection: "column", alignItems: "center", border: `1px dashed ${colors.border}`, borderRadius: "10px", padding: "26px", cursor: "pointer" }}>
                            {entry.preview ? <img src={entry.preview} alt="" style={{ width: "100%", borderRadius: "8px" }} /> : <>
                                <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: "22px", color: colors.accent }}></i>
                                <span style={{ color: colors.tan, marginTop: "6px", fontSize: "13px" }}>Drag image to upload or</span>
                                <span style={{ background: colors.accent, color: "#fff", borderRadius: "16px", padding: "6px 18px", marginTop: "8px", fontSize: "13px" }}>Browse Image</span>
                                <small style={{ marginTop: "6px" }}>JPG up to 10MB/Image</small>
                            </>}
                            <input type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleUpload(index, e)} />
                        </label>
                        <small style={{ color: colors.accent, display: "block", marginTop: "8px" }}><i className="fa-regular fa-circle-info"></i> Supported formats: JPG, PNG. Max file size: 10 MB</small>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "14px" }}>
                            <div><small style={{ color: colors.text, fontWeight: 600 }}>Max File Size (Width &amp; Height)</small><div style={{ fontSize: "13px" }}>1024x1024</div></div>
                        </div>
                        <small style={{ color: colors.text, fontWeight: 600 }}>DPI/Resolution</small><div style={{ fontSize: "13px" }}>72 dpi</div>
                    </div>
                ))}
                <div style={{ margin: "16px 0" }}>
                    <button type="button" onClick={addEntry} style={{ background: colors.tan, color: "#fff", border: "none", borderRadius: "10px", padding: "10px 20px", fontSize: "13px" }}>+ Add</button>
                </div>
                <div style={{ marginBottom: "26px" }}>
                    <button type="button" disabled={isSaving} onClick={handleSubmit} style={primaryBtn}>{isSaving ? "Submitting..." : "Submit"}</button>
                </div>
            </div>
        </div>
    );
}

export default UploadCompetitionEntries;
