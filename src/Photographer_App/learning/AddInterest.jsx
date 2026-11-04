import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn, colors } from "../shell/mobileStyles";

function AddInterest() {
    const navigate = useNavigate();
    const [interest, setInterest] = useState("");
    const [preview, setPreview] = useState("");
    const [file, setFile] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    const handleUpload = (e) => {
        const f = e.target.files?.[0];
        if (f) {
            setPreview(URL.createObjectURL(f));
            setFile(f);
        }
    };

    const handleSave = async () => {
        if (!interest.trim()) return;
        setIsSaving(true);
        try {
            const payload = new FormData();
            payload.append("interest", interest.trim());
            if (file) payload.append("image", file);
            await apiClient.post("/member-admin/profile/interests-brands", payload, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(-1);
        } catch (error) {
            console.error("Add interest error:", error);
            alert(error.response?.data?.message || "Unable to save interest.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Add New Interest" />
            <div style={{ padding: "0 20px" }}>
                <label style={labelStyle}>Topic Name</label>
                <input type="text" placeholder="Text here..." value={interest} onChange={(e) => setInterest(e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Upload Thumbnail</label>
                <label style={{ display: "flex", flexDirection: "column", alignItems: "center", border: `1px dashed ${colors.border}`, borderRadius: "10px", padding: "26px", cursor: "pointer" }}>
                    {preview ? <img src={preview} alt="" style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover" }} /> : <>
                        <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: "22px", color: colors.accent }}></i>
                        <span style={{ color: colors.tan, marginTop: "6px", fontSize: "13px" }}>Drag image to upload or</span>
                        <span style={{ background: colors.accent, color: "#fff", borderRadius: "16px", padding: "6px 18px", marginTop: "8px", fontSize: "13px" }}>Browse Image</span>
                    </>}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleUpload} />
                </label>
                <div style={{ margin: "40px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default AddInterest;
