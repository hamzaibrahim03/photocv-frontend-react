import { useNavigate } from "react-router";
import { colors } from "./mobileStyles";

function BackHeader({ title, actions }) {
    const navigate = useNavigate();
    return (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <button type="button" onClick={() => navigate(-1)} style={{ background: "none", border: "none", fontSize: "20px", color: colors.text, padding: 0 }}>
                    <i className="fa-solid fa-arrow-left"></i>
                </button>
                <h2 style={{ fontSize: "19px", fontWeight: 500, color: colors.text, margin: 0 }}>{title}</h2>
            </div>
            {actions && <div style={{ display: "flex", gap: "12px" }}>{actions}</div>}
        </div>
    );
}

export default BackHeader;
