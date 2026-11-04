import { useNavigate } from "react-router";
import { colors, getUser } from "./mobileStyles";

function TopHeader({ onMenu }) {
    const navigate = useNavigate();
    const user = getUser();
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || "Photographer";

    return (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: `1px solid ${colors.border}` }}>
            <button type="button" onClick={onMenu} style={{ background: "none", border: "none", fontSize: "20px", color: colors.text, padding: 0 }}>
                <i className="fa-solid fa-bars"></i>
            </button>
            <strong style={{ fontSize: "16px", color: colors.text, fontWeight: 500 }}>{name}</strong>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <button type="button" onClick={() => navigate("/photographer-app/notifications")} style={{ background: "none", border: "none", fontSize: "18px", color: colors.text, position: "relative" }}>
                    <i className="fa-regular fa-bell"></i>
                </button>
                <img src={user.profile_image_url || "/placeholder.jpg"} alt="" onClick={() => navigate("/photographer-app/settings")} style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover", cursor: "pointer" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
            </div>
        </div>
    );
}

export default TopHeader;
