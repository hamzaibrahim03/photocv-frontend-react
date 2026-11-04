import { useState } from "react";
import BackHeader from "../shell/BackHeader";
import { colors } from "../shell/mobileStyles";

function ScanQRCamera() {
    const [granted, setGranted] = useState(false);

    const requestCamera = async () => {
        try {
            await navigator.mediaDevices.getUserMedia({ video: true });
            setGranted(true);
        } catch (error) {
            console.error("Camera permission error:", error);
            alert("Camera access was denied.");
        }
    };

    return (
        <div style={{ maxWidth: "430px", margin: "0 auto", minHeight: "100vh", background: "#000" }}>
            <div style={{ padding: "18px 20px" }}>
                <button type="button" onClick={() => window.history.back()} style={{ display: "flex", alignItems: "center", gap: "14px", background: "none", border: "none", color: "#fff", fontSize: "18px" }}>
                    <i className="fa-solid fa-arrow-left"></i> <span style={{ fontSize: "16px" }}>Scan QR Code</span>
                </button>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "70vh" }}>
                {!granted ? (
                    <div style={{ background: "#fff", borderRadius: "16px", padding: "30px", textAlign: "center", maxWidth: "280px" }}>
                        <div style={{ width: "50px", height: "50px", borderRadius: "50%", border: `2px solid ${colors.accent}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                            <i className="fa-solid fa-camera" style={{ color: colors.accent }}></i>
                        </div>
                        <strong style={{ color: colors.text }}>Enable Camera</strong>
                        <p style={{ color: "#999", fontSize: "13px", margin: "10px 0 16px" }}>Photos are just one permission away. Allow Photo.cv to use your phone camera and start scanning QR Codes</p>
                        <button type="button" onClick={requestCamera} style={{ background: colors.dark, color: "#fff", border: "none", borderRadius: "10px", padding: "12px 24px", width: "100%" }}>Enable Camera Access</button>
                    </div>
                ) : (
                    <p style={{ color: "#fff" }}>Point your camera at a QR code.</p>
                )}
            </div>
        </div>
    );
}

export default ScanQRCamera;
