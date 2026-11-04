import { useNavigate } from "react-router";
import BackHeader from "../shell/BackHeader";
import { page, colors, getUser } from "../shell/mobileStyles";

function SettingsMenu() {
    const navigate = useNavigate();
    const user = getUser();
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || "Kamran Chohdry";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/admin/login");
    };

    return (
        <div style={page}>
            <BackHeader title="Settings" />
            <div style={{ padding: "0 20px", textAlign: "center" }}>
                <img src={user.profile_image_url || "/placeholder.jpg"} alt="" style={{ width: "90px", height: "90px", borderRadius: "50%", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                <h3 style={{ color: colors.text, margin: "12px 0 2px" }}>{name}</h3>
                <p style={{ color: "#999", fontSize: "13px" }}>{user.email}</p>

                <div style={{ textAlign: "left", marginTop: "20px" }}>
                    {[["Profile Settings", "/photographer-app/settings/profile"], ["Photographer Settings", "/photographer-app/settings/wizard"], ["Security Settings", "/photographer-app/settings/security"]].map(([label, path]) => (
                        <div key={label} onClick={() => navigate(path)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: `1px solid ${colors.border}`, cursor: "pointer" }}>
                            <span style={{ color: colors.text }}>{label}</span>
                            <i className="fa-solid fa-chevron-right" style={{ color: "#ccc" }}></i>
                        </div>
                    ))}
                    <div style={{ padding: "16px 0", borderBottom: `1px solid ${colors.border}`, color: colors.accent, cursor: "pointer" }}>Delete Account</div>
                    <div onClick={handleLogout} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", color: colors.accent, cursor: "pointer" }}>
                        <span>Logout</span>
                        <i className="fa-solid fa-right-from-bracket"></i>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SettingsMenu;
