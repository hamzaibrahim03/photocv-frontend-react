import { useNavigate, useLocation } from "react-router";
import { colors } from "./mobileStyles";

const TABS = [
    { key: "home", icon: "fa-house", label: "Home", path: "/photographer-app" },
    { key: "calendar", icon: "fa-calendar", label: "Calendar", path: "/photographer-app/bookings" },
    { key: "qr", icon: "fa-expand", label: "QR Scan", path: "/photographer-app/qr" },
    { key: "learning", icon: "fa-clipboard-list", label: "Learning", path: "/photographer-app/learning" },
    { key: "gallery", icon: "fa-grip", label: "Gallery", path: "/photographer-app/photos" },
];

function BottomNav({ active }) {
    const navigate = useNavigate();
    const location = useLocation();
    const current = active || TABS.find((t) => t.path === location.pathname)?.key;

    return (
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "430px", background: "#fff", borderTop: `1px solid ${colors.border}`, display: "flex", justifyContent: "space-around", padding: "10px 0 16px", zIndex: 10 }}>
            {TABS.map((tab) => {
                const isActive = current === tab.key;
                return (
                    <button key={tab.key} type="button" onClick={() => navigate(tab.path)} style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", color: isActive ? colors.accent : "#999", cursor: "pointer" }}>
                        <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: isActive ? colors.accent : "transparent", color: isActive ? "#fff" : "#999", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
                            <i className={`fa-solid ${tab.icon}`}></i>
                        </span>
                        <span style={{ fontSize: "10px" }}>{tab.label}</span>
                    </button>
                );
            })}
        </div>
    );
}

export default BottomNav;
