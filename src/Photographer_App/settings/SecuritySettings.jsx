import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn } from "../shell/mobileStyles";

function SecuritySettings() {
    const navigate = useNavigate();
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (newPassword !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }
        setIsSaving(true);
        try {
            await apiClient.put("/account/password", {
                current_password: currentPassword,
                new_password: newPassword,
                new_password_confirmation: confirmPassword,
            });
            navigate(-1);
        } catch (error) {
            console.error("Security settings save error:", error);
            alert(error.response?.data?.message || "Unable to update password.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Security Settings" />
            <div style={{ padding: "0 20px" }}>
                <label style={{ ...labelStyle, marginTop: "16px" }}>Current Password</label>
                <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Change Password</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Confirm Password</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={inputStyle} />
                <div style={{ margin: "30px 0" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save Changes"}</button>
                </div>
            </div>
        </div>
    );
}

export default SecuritySettings;
