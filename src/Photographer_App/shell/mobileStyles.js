export const colors = {
    accent: "#cc445e",
    dark: "#4c4036",
    tan: "#99816b",
    bg: "#fff",
    pageBg: "#faf8f5",
    border: "#e5ded7",
    text: "#2b2b2b",
    muted: "#888",
};

export const page = { maxWidth: "430px", margin: "0 auto", minHeight: "100vh", background: colors.bg, position: "relative", paddingBottom: "90px" };
export const inputStyle = { width: "100%", padding: "12px 14px", borderRadius: "8px", border: `1px solid ${colors.border}`, fontSize: "14px" };
export const labelStyle = { display: "block", fontSize: "13px", color: colors.text, marginBottom: "6px", marginTop: "16px" };
export const primaryBtn = { width: "100%", background: colors.accent, color: "#fff", border: "none", borderRadius: "10px", padding: "14px", fontWeight: 600, cursor: "pointer", fontSize: "15px" };
export const card = { background: "#fff", borderRadius: "12px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: "14px" };
export const fabStyle = { position: "fixed", bottom: "90px", right: "max(16px, calc(50% - 215px + 16px))", width: "52px", height: "52px", borderRadius: "50%", background: colors.accent, color: "#fff", border: "none", fontSize: "22px", boxShadow: "0 4px 12px rgba(204,68,94,0.4)", cursor: "pointer", zIndex: 20 };

export function getUser() {
    try {
        return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
        return {};
    }
}
