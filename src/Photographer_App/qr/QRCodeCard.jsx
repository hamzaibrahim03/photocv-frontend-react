import BackHeader from "../shell/BackHeader";
import { page, colors, getUser } from "../shell/mobileStyles";

function QRCodeCard({ pageTitle, name, handle, instructions }) {
    return (
        <div style={page}>
            <BackHeader title={pageTitle} />
            <div style={{ padding: "0 20px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <img src="/placeholder.jpg" alt="" style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
                        <div>
                            <strong style={{ color: colors.text, fontSize: "14px" }}>{name}</strong>
                            <div style={{ color: "#999", fontSize: "12px" }}>{handle}</div>
                        </div>
                    </div>
                    <button type="button" style={{ background: "#fff", border: `1px solid ${colors.border}`, color: colors.text, borderRadius: "16px", padding: "6px 14px", fontSize: "12px" }}><i className="fa-solid fa-share-nodes"></i> Share</button>
                </div>
                <div style={{ width: "220px", height: "220px", background: "#fff", margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <i className="fa-solid fa-qrcode" style={{ fontSize: "140px", color: colors.accent }}></i>
                </div>
                <p style={{ textAlign: "center", color: colors.text, fontWeight: 600 }}>{instructions.title}</p>
                <p style={{ textAlign: "center", color: "#999", fontSize: "13px" }}>{instructions.body}</p>
            </div>
        </div>
    );
}

export function MyProfileQR() {
    const user = getUser();
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || "Kamran Chohdry";
    return <QRCodeCard pageTitle="My Profile QR" name={name} handle={`${user.username || "kamran187"}.photo.cv`} instructions={{ title: "Scan code to instantly receive your photos", body: "If you share it with someone, they can scan it with their camera to send your photos." }} />;
}
export function PhotoRequestQR() {
    const user = getUser();
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || "Kamran Chohdry";
    return <QRCodeCard pageTitle="Photo Request QR" name={name} handle={`${user.username || "kamran187"}.photo.cv/request`} instructions={{ title: "Scan code to instantly send a request", body: "If you share it with someone, they can instantly send you a request." }} />;
}
export default QRCodeCard;
