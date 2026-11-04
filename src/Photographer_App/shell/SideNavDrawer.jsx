import { useNavigate } from "react-router";
import { colors } from "./mobileStyles";

const CLUB_LINKS = [
    { icon: "fa-gauge", label: "Dashboard", path: "/dashboard" },
    { icon: "fa-calendar-days", label: "Events", path: "/event" },
    { icon: "fa-star", label: "Competitions", path: "/competitions" },
    { icon: "fa-users", label: "Members", path: "/members" },
    { icon: "fa-images", label: "Galleries", path: "/gallery" },
    { icon: "fa-bullhorn", label: "Notices", path: "/notices" },
    { icon: "fa-globe", label: "News", path: "/news" },
    { icon: "fa-file-lines", label: "Pages", path: "/pages" },
    { icon: "fa-gear", label: "Admin", path: "/club" },
];

const PROFILE_LINKS = [
    { icon: "fa-id-card", label: "My CV", path: "/about" },
    { icon: "fa-circle-user", label: "Calendar", path: "/photographer-app/bookings" },
    { icon: "fa-pen-to-square", label: "Notebook", path: "/notebook" },
    { icon: "fa-pen", label: "Gallery", path: "/photographer-app/photos" },
    { icon: "fa-expand", label: "QR Scan", path: "/photographer-app/qr" },
    { icon: "fa-users", label: "Clubs", path: "/photographer-app/clubs" },
    { icon: "fa-gear", label: "Settings", path: "/photographer-app/settings" },
];

function SideNavDrawer({ open, onClose }) {
    const navigate = useNavigate();
    if (!open) return null;

    const go = (path) => {
        onClose();
        navigate(path);
    };

    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 50 }}>
            <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
            <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: "78%", maxWidth: "340px", background: "#fff", padding: "24px 20px", overflowY: "auto" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "20px" }}>
                    <span style={{ fontSize: "22px", fontFamily: "serif", color: colors.dark }}>photo.</span>
                    <span style={{ fontSize: "22px", fontWeight: 700, color: colors.dark }}>cv</span>
                    <span style={{ color: colors.accent, fontSize: "22px" }}>/</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: colors.accent, fontWeight: 600, marginBottom: "10px" }}>
                    <span><i className="fa-solid fa-circle" style={{ fontSize: "10px", marginRight: "8px" }}></i>Ryton Club</span>
                    <i className="fa-solid fa-chevron-down"></i>
                </div>
                {CLUB_LINKS.map((link) => (
                    <button key={link.label} type="button" onClick={() => go(link.path)} style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%", background: "none", border: "none", padding: "12px 0", color: colors.text, fontSize: "15px", textAlign: "left" }}>
                        <i className={`fa-regular ${link.icon}`} style={{ width: "18px" }}></i> {link.label}
                    </button>
                ))}

                <hr style={{ border: "none", borderTop: `1px solid ${colors.border}`, margin: "14px 0" }} />

                <div style={{ color: colors.accent, fontWeight: 600, marginBottom: "10px" }}>My Profile</div>
                {PROFILE_LINKS.map((link) => (
                    <button key={link.label} type="button" onClick={() => go(link.path)} style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%", background: "none", border: "none", padding: "12px 0", color: colors.text, fontSize: "15px", textAlign: "left" }}>
                        <i className={`fa-regular ${link.icon}`} style={{ width: "18px" }}></i> {link.label}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SideNavDrawer;
