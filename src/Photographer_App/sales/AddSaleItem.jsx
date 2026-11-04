import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn, colors } from "../shell/mobileStyles";

function AddSaleItem() {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [condition, setCondition] = useState("new");
    const [status, setStatus] = useState("active");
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
        if (!title.trim() || price === "") {
            alert("Please fill in at least the title and price.");
            return;
        }
        setIsSaving(true);
        try {
            const payload = new FormData();
            payload.append("title", title.trim());
            payload.append("category", category.trim());
            payload.append("description", description.trim());
            payload.append("price", price);
            payload.append("condition", condition);
            payload.append("status", status);
            if (file) payload.append("image", file);
            await apiClient.post("/Photographer/sales", payload, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(-1);
        } catch (error) {
            console.error("Add sale item error:", error);
            alert(error.response?.data?.message || "Unable to save item.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Add Item" />
            <div style={{ padding: "0 20px" }}>
                <label style={{ ...labelStyle, marginTop: 0 }}>Upload Image</label>
                <label style={{ display: "flex", flexDirection: "column", alignItems: "center", border: `1px dashed ${colors.border}`, borderRadius: "10px", padding: "26px", cursor: "pointer" }}>
                    {preview ? <img src={preview} alt="" style={{ width: "100%", borderRadius: "8px" }} /> : <>
                        <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: "22px", color: colors.accent }}></i>
                        <span style={{ color: colors.tan, marginTop: "6px", fontSize: "13px" }}>Drag image to upload or</span>
                        <span style={{ background: colors.accent, color: "#fff", borderRadius: "16px", padding: "6px 18px", marginTop: "8px", fontSize: "13px" }}>Browse Image</span>
                    </>}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleUpload} />
                </label>

                <label style={labelStyle}>Title</label>
                <input type="text" placeholder="Text here..." value={title} onChange={(e) => setTitle(e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Description</label>
                <textarea rows={4} placeholder="Text here..." value={description} onChange={(e) => setDescription(e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Price</label>
                <input type="number" placeholder="Text here..." value={price} onChange={(e) => setPrice(e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Category</label>
                <input type="text" placeholder="Text here..." value={category} onChange={(e) => setCategory(e.target.value)} style={inputStyle} />

                <label style={labelStyle}>Condition</label>
                <div style={{ display: "flex", gap: "10px" }}>
                    {[["new", "New"], ["used", "Used"]].map(([v, l]) => (
                        <button key={v} type="button" onClick={() => setCondition(v)} style={{ flex: 1, background: condition === v ? "#fde8ec" : "#fff", border: `1px solid ${condition === v ? colors.accent : colors.border}`, color: condition === v ? colors.accent : colors.text, borderRadius: "8px", padding: "10px" }}>
                            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: condition === v ? colors.accent : "#ddd", display: "inline-block", marginRight: "6px" }} />{l}
                        </button>
                    ))}
                </div>

                <label style={labelStyle}>Status</label>
                <div style={{ display: "flex", gap: "10px" }}>
                    {[["active", "Available"], ["sold", "Sold"]].map(([v, l]) => (
                        <button key={v} type="button" onClick={() => setStatus(v)} style={{ flex: 1, background: status === v ? "#fde8ec" : "#fff", border: `1px solid ${status === v ? colors.accent : colors.border}`, color: status === v ? colors.accent : colors.text, borderRadius: "8px", padding: "10px" }}>
                            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: status === v ? colors.accent : "#ddd", display: "inline-block", marginRight: "6px" }} />{l}
                        </button>
                    ))}
                </div>

                <div style={{ margin: "30px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default AddSaleItem;
