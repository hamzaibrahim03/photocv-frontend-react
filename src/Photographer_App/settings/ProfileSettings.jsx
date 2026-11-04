import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn, getUser } from "../shell/mobileStyles";

function ProfileSettings() {
    const navigate = useNavigate();
    const user = getUser();
    const [form, setForm] = useState({
        name: [user.first_name, user.last_name].filter(Boolean).join(" "),
        username: user.username || "",
        email: user.email || "",
    });
    const [isSaving, setIsSaving] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const [first_name, ...rest] = form.name.trim().split(/\s+/);
            await apiClient.put("/profile/update", { first_name, last_name: rest.join(" "), email: form.email.trim() });
            navigate(-1);
        } catch (error) {
            console.error("Profile settings save error:", error);
            alert(error.response?.data?.message || "Unable to save profile.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Profile Settings" />
            <div style={{ padding: "0 20px", textAlign: "center" }}>
                <div style={{ position: "relative", width: "fit-content", margin: "10px auto 20px" }}>
                    <img src={user.profile_image_url || "/placeholder.jpg"} alt="" style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                    <button type="button" style={{ position: "absolute", bottom: 0, right: 0, background: "#cc445e", color: "#fff", border: "none", borderRadius: "50%", width: "30px", height: "30px" }}><i className="fa-solid fa-camera"></i></button>
                </div>
                <div style={{ textAlign: "left" }}>
                    <label style={{ ...labelStyle, marginTop: 0 }}>Name</label>
                    <input type="text" value={form.name} onChange={(e) => update("name", e.target.value)} style={inputStyle} />
                    <label style={labelStyle}>Username</label>
                    <input type="text" value={form.username} onChange={(e) => update("username", e.target.value)} style={inputStyle} />
                    <label style={labelStyle}>Email</label>
                    <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} style={inputStyle} />
                </div>
                <div style={{ margin: "30px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save Changes"}</button>
                </div>
            </div>
        </div>
    );
}

export default ProfileSettings;
