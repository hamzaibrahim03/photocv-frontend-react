import { useNavigate } from "react-router";
import TopHeader from "../shell/TopHeader";
import BottomNav from "../shell/BottomNav";
import { page, colors } from "../shell/mobileStyles";

const ITEMS = [
    { icon: "fa-expand", title: "Scan QR Code", desc: "Follow users or view shared photos instantly", path: "/photographer-app/qr/scan" },
    { icon: "fa-qrcode", title: "My Profile QR", desc: "Share your profile in one quick scan", path: "/photographer-app/qr/profile" },
    { icon: "fa-qrcode", title: "Photo Request QR", desc: "Let others send you photo requests easily", path: "/photographer-app/qr/requests" },
    { icon: "fa-qrcode", title: "Photo QR", desc: "Share your photo for quick viewing or download", path: "/photographer-app/qr/photos" },
];

function QRScanHub() {
    const navigate = useNavigate();
    return (
        <div style={page}>
            <TopHeader onMenu={() => {}} />
            <div style={{ padding: "6px 20px" }}>
                {ITEMS.map((item) => (
                    <div key={item.title} onClick={() => navigate(item.path)} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "18px 0", borderBottom: `1px solid ${colors.border}`, cursor: "pointer" }}>
                        <div style={{ flex: 1 }}>
                            <strong style={{ color: colors.text }}>{item.title}</strong>
                            <div style={{ fontSize: "12px", color: "#999" }}>{item.desc}</div>
                        </div>
                        <i className={`fa-solid ${item.icon}`} style={{ color: colors.text, fontSize: "20px" }}></i>
                    </div>
                ))}
            </div>
            <BottomNav active="qr" />
        </div>
    );
}

export default QRScanHub;
