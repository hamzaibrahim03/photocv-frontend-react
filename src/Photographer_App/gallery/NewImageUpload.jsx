import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn, colors } from "../shell/mobileStyles";

function ToggleRow({ label, value, onChange, trueLabel = "Enable", falseLabel = "Disable" }) {
    return (
        <>
            <label style={labelStyle}>{label}</label>
            <div style={{ display: "flex", gap: "10px" }}>
                {[[true, trueLabel], [false, falseLabel]].map(([v, l]) => (
                    <button key={l} type="button" onClick={() => onChange(v)} style={{ flex: 1, background: value === v ? "#fde8ec" : "#fff", border: `1px solid ${value === v ? colors.accent : colors.border}`, color: value === v ? colors.accent : colors.text, borderRadius: "8px", padding: "10px" }}>
                        <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: value === v ? colors.accent : "#ddd", display: "inline-block", marginRight: "6px" }} />{l}
                    </button>
                ))}
            </div>
        </>
    );
}

function NewImageUpload() {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [preview, setPreview] = useState("");
    const [file, setFile] = useState(null);
    const [allowComments, setAllowComments] = useState(true);
    const [allowLikes, setAllowLikes] = useState(true);
    const [isPublic, setIsPublic] = useState(true);
    const [showInPortfolio, setShowInPortfolio] = useState(true);
    const [showExif, setShowExif] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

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
            payload.append("title", title);
            payload.append("allow_comments", allowComments ? "1" : "0");
            payload.append("allow_likes", allowLikes ? "1" : "0");
            payload.append("visibility", isPublic ? "public" : "private");
            payload.append("show_in_portfolio", showInPortfolio ? "1" : "0");
            payload.append("show_exif", showExif ? "1" : "0");
            if (file) payload.append("image", file);
            await apiClient.post("/upload-gallery-images", payload, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(-1);
        } catch (error) {
            console.error("Upload image error:", error);
            alert(error.response?.data?.message || "Unable to upload image.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="New Image" />
            <div style={{ padding: "0 20px" }}>
                <label style={{ ...labelStyle, marginTop: 0 }}>Title</label>
                <input type="text" placeholder="Text here..." value={title} onChange={(e) => setTitle(e.target.value)} style={inputStyle} />

                <label style={labelStyle}>Upload Image</label>
                <label style={{ display: "flex", flexDirection: "column", alignItems: "center", border: `1px dashed ${colors.border}`, borderRadius: "10px", padding: "26px", cursor: "pointer" }}>
                    {preview ? <img src={preview} alt="" style={{ width: "100%", borderRadius: "8px" }} /> : <>
                        <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: "22px", color: colors.accent }}></i>
                        <span style={{ color: colors.tan, marginTop: "6px", fontSize: "13px" }}>Drag image to upload or</span>
                        <span style={{ background: colors.accent, color: "#fff", borderRadius: "16px", padding: "6px 18px", marginTop: "8px", fontSize: "13px" }}>Browse Image</span>
                    </>}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleUpload} />
                </label>

                <ToggleRow label="Allow Comments" value={allowComments} onChange={setAllowComments} />
                <ToggleRow label="Allow Likes" value={allowLikes} onChange={setAllowLikes} />
                <ToggleRow label="Appearance" value={isPublic} onChange={setIsPublic} trueLabel="Public" falseLabel="Private" />
                <ToggleRow label="Display in Portfolio" value={showInPortfolio} onChange={setShowInPortfolio} />
                <ToggleRow label="EXIF Details" value={showExif} onChange={setShowExif} />

                <div style={{ margin: "30px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default NewImageUpload;
