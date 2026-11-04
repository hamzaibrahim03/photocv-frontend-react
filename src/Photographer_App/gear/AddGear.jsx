import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn, colors } from "../shell/mobileStyles";

const initialForm = {
    title: "", description: "", categoryId: "", system: "", type: "", modelName: "",
    price: "", purchaseDate: "", dealer: "", serialNumber: "", condition: "new",
};

function AddGear() {
    const navigate = useNavigate();
    const [form, setForm] = useState(initialForm);
    const [preview, setPreview] = useState("");
    const [file, setFile] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleImage = (e) => {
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
            payload.append("description", form.description);
            if (form.categoryId) payload.append("category_id", form.categoryId);
            payload.append("system", form.system);
            payload.append("type", form.type);
            payload.append("model_name", form.modelName);
            payload.append("purchase_price", form.price);
            payload.append("purchase_date", form.purchaseDate);
            payload.append("dealer", form.dealer);
            payload.append("serial_number", form.serialNumber);
            payload.append("condition", form.condition);
            if (file) payload.append("image", file);
            await apiClient.post("/gears", payload, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(-1);
        } catch (error) {
            console.error("Add gear error:", error);
            alert(error.response?.data?.message || "Unable to save gear.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Add Gear" />
            <div style={{ padding: "0 20px" }}>
                <label style={{ ...labelStyle, marginTop: 0 }}>Upload Image</label>
                <label style={{ display: "flex", flexDirection: "column", alignItems: "center", border: `1px dashed ${colors.border}`, borderRadius: "10px", padding: "26px", cursor: "pointer" }}>
                    {preview ? <img src={preview} alt="" style={{ width: "100%", borderRadius: "8px" }} /> : <>
                        <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: "22px", color: colors.accent }}></i>
                        <span style={{ color: colors.tan, marginTop: "6px", fontSize: "13px" }}>Drag image to upload or</span>
                        <span style={{ background: colors.accent, color: "#fff", borderRadius: "16px", padding: "6px 18px", marginTop: "8px", fontSize: "13px" }}>Browse Image</span>
                    </>}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleImage} />
                </label>

                <label style={labelStyle}>Title</label>
                <input type="text" placeholder="Text here..." value={form.title} onChange={(e) => update("title", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Description</label>
                <textarea rows={3} placeholder="Text here..." value={form.description} onChange={(e) => update("description", e.target.value)} style={inputStyle} />

                <h5 style={{ color: colors.accent, marginTop: "24px" }}>Basic Gear Information</h5>
                <label style={labelStyle}>System</label>
                <select value={form.system} onChange={(e) => update("system", e.target.value)} style={inputStyle}><option value="">- Select -</option></select>
                <label style={labelStyle}>Category</label>
                <select value={form.categoryId} onChange={(e) => update("categoryId", e.target.value)} style={inputStyle}><option value="">- Select -</option></select>
                <label style={labelStyle}>Type</label>
                <input type="text" placeholder="e.g., Prime Lens, Telephoto, Mirrorless" value={form.type} onChange={(e) => update("type", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Model Name</label>
                <input type="text" placeholder="e.g., Canon R5, XF 18-135mm" value={form.modelName} onChange={(e) => update("modelName", e.target.value)} style={inputStyle} />

                <h5 style={{ color: colors.accent, marginTop: "24px" }}>Purchase &amp; Ownership Details</h5>
                <label style={labelStyle}>Brought for (Price)</label>
                <input type="number" placeholder="Text here..." value={form.price} onChange={(e) => update("price", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Purchase Date</label>
                <input type="date" value={form.purchaseDate} onChange={(e) => update("purchaseDate", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Dealer</label>
                <input type="text" placeholder="Text here..." value={form.dealer} onChange={(e) => update("dealer", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Serial Number</label>
                <input type="text" placeholder="Text here..." value={form.serialNumber} onChange={(e) => update("serialNumber", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Condition</label>
                <div style={{ display: "flex", gap: "20px" }}>
                    {["new", "used"].map((c) => (
                        <label key={c} style={{ display: "flex", alignItems: "center", gap: "6px", textTransform: "capitalize" }}>
                            <input type="radio" checked={form.condition === c} onChange={() => update("condition", c)} /> {c}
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

export default AddGear;
