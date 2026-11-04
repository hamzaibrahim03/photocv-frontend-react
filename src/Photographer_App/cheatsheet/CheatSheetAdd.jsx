import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn, colors } from "../shell/mobileStyles";

const initialForm = {
    categoryId: "", title: "", description: "", thumbnailFile: null, thumbnailPreview: "",
    shutterMin: "0", shutterMax: "10000", isoMin: "0", isoMax: "10000", apertureMin: "0", apertureMax: "10000",
    lens: "", camera: "", whiteBalance: "", noiseReduction: "", notes: "",
    tipsTitle: "", tips: ["", ""], accessories: [], tags: [], visibility: "public",
};

function CheatSheetAdd() {
    const navigate = useNavigate();
    const [form, setForm] = useState(initialForm);
    const [isSaving, setIsSaving] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleThumbnail = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            update("thumbnailPreview", URL.createObjectURL(file));
            update("thumbnailFile", file);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const payload = new FormData();
            payload.append("title", form.title);
            payload.append("description", form.description);
            if (form.categoryId) payload.append("category_id", form.categoryId);
            payload.append("shutter_min", form.shutterMin);
            payload.append("shutter_max", form.shutterMax);
            payload.append("iso_min", form.isoMin);
            payload.append("iso_max", form.isoMax);
            payload.append("aperture_min", form.apertureMin);
            payload.append("aperture_max", form.apertureMax);
            payload.append("lens", form.lens);
            payload.append("camera", form.camera);
            payload.append("white_balance", form.whiteBalance);
            payload.append("noise_reduction", form.noiseReduction);
            payload.append("notes", form.notes);
            form.tips.filter(Boolean).forEach((t) => payload.append("tips[]", t));
            form.accessories.forEach((a) => payload.append("accessories[]", a));
            form.tags.forEach((t) => payload.append("tags[]", t));
            payload.append("visibility", form.visibility);
            if (form.thumbnailFile) payload.append("thumbnail", form.thumbnailFile);
            await apiClient.post("/cheat-sheets", payload, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(-1);
        } catch (error) {
            console.error("Add cheat sheet error:", error);
            alert(error.response?.data?.message || "Unable to save sheet.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Add New Sheet" />
            <div style={{ padding: "0 20px" }}>
                <label style={labelStyle}>Category</label>
                <select value={form.categoryId} onChange={(e) => update("categoryId", e.target.value)} style={inputStyle}><option value="">- Select -</option></select>
                <label style={labelStyle}>Title</label>
                <input type="text" placeholder="Text here..." value={form.title} onChange={(e) => update("title", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Description</label>
                <textarea rows={3} placeholder="Text here..." value={form.description} onChange={(e) => update("description", e.target.value)} style={inputStyle} />

                <label style={labelStyle}>Upload Thumbnail</label>
                <label style={{ display: "flex", flexDirection: "column", alignItems: "center", border: `1px dashed ${colors.border}`, borderRadius: "10px", padding: "26px", cursor: "pointer" }}>
                    {form.thumbnailPreview ? <img src={form.thumbnailPreview} alt="" style={{ width: "100%", borderRadius: "8px" }} /> : <>
                        <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: "22px", color: colors.accent }}></i>
                        <span style={{ color: colors.tan, marginTop: "6px", fontSize: "13px" }}>Drag image to upload or</span>
                        <span style={{ background: colors.accent, color: "#fff", borderRadius: "16px", padding: "6px 18px", marginTop: "8px", fontSize: "13px" }}>Browse Image</span>
                    </>}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleThumbnail} />
                </label>

                <h5 style={{ color: colors.accent, marginTop: "26px" }}>Manual Settings</h5>
                {[["Shutter", "shutterMin", "shutterMax"], ["ISO", "isoMin", "isoMax"], ["Aperture", "apertureMin", "apertureMax"]].map(([label, minKey, maxKey]) => (
                    <div key={label} style={{ marginBottom: "18px" }}>
                        <label style={{ ...labelStyle, marginTop: 0 }}>{label}</label>
                        <input type="range" min="0" max="10000" value={form[minKey]} onChange={(e) => update(minKey, e.target.value)} style={{ width: "100%", accentColor: colors.accent }} />
                        <div style={{ display: "flex", gap: "10px" }}>
                            <input type="number" value={form[minKey]} onChange={(e) => update(minKey, e.target.value)} style={inputStyle} />
                            <span style={{ alignSelf: "center" }}>-</span>
                            <input type="number" value={form[maxKey]} onChange={(e) => update(maxKey, e.target.value)} style={inputStyle} />
                        </div>
                    </div>
                ))}

                <h5 style={{ color: colors.accent, marginTop: "26px" }}>Essential Settings</h5>
                {[["Lens", "lens"], ["Camera", "camera"], ["White Balance", "whiteBalance"], ["In Camera Noise Reduction", "noiseReduction"]].map(([label, key]) => (
                    <div key={key}>
                        <label style={labelStyle}>{label}</label>
                        <input type="text" placeholder="Text here..." value={form[key]} onChange={(e) => update(key, e.target.value)} style={inputStyle} />
                    </div>
                ))}
                <label style={labelStyle}>Notes</label>
                <textarea rows={3} placeholder="Text here..." value={form.notes} onChange={(e) => update("notes", e.target.value)} style={inputStyle} />

                <h5 style={{ color: colors.accent, marginTop: "26px" }}>Tips</h5>
                <label style={labelStyle}>Title</label>
                <input type="text" placeholder="Text here..." value={form.tipsTitle} onChange={(e) => update("tipsTitle", e.target.value)} style={inputStyle} />
                {form.tips.map((tip, i) => (
                    <div key={i} style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "10px" }}>
                        <span style={{ color: colors.text }}>{i + 1}.</span>
                        <input type="text" placeholder="Text here..." value={tip} onChange={(e) => { const next = [...form.tips]; next[i] = e.target.value; update("tips", next); }} style={{ ...inputStyle, flex: 1 }} />
                        <button type="button" onClick={() => update("tips", [...form.tips, ""])} style={{ background: "none", border: "none", color: colors.accent }}><i className="fa-regular fa-circle-plus"></i></button>
                        {i > 0 && <button type="button" onClick={() => update("tips", form.tips.filter((_, idx) => idx !== i))} style={{ background: "none", border: "none", color: colors.accent }}><i className="fa-regular fa-circle-minus"></i></button>}
                    </div>
                ))}

                <h5 style={{ color: colors.accent, marginTop: "26px" }}>Accessories</h5>
                <div style={{ display: "flex", gap: "8px" }}>
                    <input type="text" placeholder="Text here..." style={{ ...inputStyle, flex: 1 }} onKeyDown={(e) => { if (e.key === "Enter" && e.currentTarget.value.trim()) { update("accessories", [...form.accessories, e.currentTarget.value.trim()]); e.currentTarget.value = ""; } }} />
                    <button type="button" style={{ background: "none", border: "none", color: colors.accent }}><i className="fa-regular fa-circle-plus"></i></button>
                </div>

                <h5 style={{ color: colors.accent, marginTop: "26px" }}>Tag</h5>
                <div style={{ display: "flex", gap: "8px" }}>
                    <input type="text" placeholder="Text here..." style={{ ...inputStyle, flex: 1 }} onKeyDown={(e) => { if (e.key === "Enter" && e.currentTarget.value.trim()) { update("tags", [...form.tags, e.currentTarget.value.trim()]); e.currentTarget.value = ""; } }} />
                    <button type="button" style={{ background: "none", border: "none", color: colors.accent }}><i className="fa-regular fa-circle-plus"></i></button>
                </div>

                <label style={labelStyle}>Visibility</label>
                <div style={{ display: "flex", gap: "20px" }}>
                    {["public", "private"].map((v) => (
                        <label key={v} style={{ display: "flex", alignItems: "center", gap: "6px", textTransform: "capitalize" }}>
                            <input type="radio" checked={form.visibility === v} onChange={() => update("visibility", v)} /> {v}
                        </label>
                    ))}
                </div>

                <div style={{ margin: "26px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default CheatSheetAdd;
