import { useEffect, useState } from "react";
import { useParams } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, primaryBtn } from "../shell/mobileStyles";

function CheatSheetDetail() {
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [sheet, setSheet] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get(`/cheat-sheets/${id}`);
                setSheet(response.data?.data || response.data || null);
            } catch (error) {
                console.error("Cheat sheet detail error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        if (id) load();
    }, [id]);

    if (isLoading) return <Loader show={true} />;
    if (!sheet) return <div style={page}><BackHeader title="My Photos" /><p style={{ padding: "20px", color: "#999" }}>Sheet not found.</p></div>;

    return (
        <div style={page}>
            <BackHeader title="My Photos" />
            <div style={{ padding: "0 20px" }}>
                <strong style={{ fontSize: "18px", color: colors.text }}>{sheet.title}</strong>
                <div style={{ display: "flex", gap: "6px", margin: "8px 0 14px" }}>
                    <span style={{ fontSize: "11px", background: "#e9d8f0", color: "#8d4fae", borderRadius: "10px", padding: "3px 10px" }}>{sheet.visibility || "Public"}</span>
                    <span style={{ fontSize: "11px", background: "#fde0e4", color: colors.accent, borderRadius: "10px", padding: "3px 10px" }}>{sheet.category?.name || "Events"}</span>
                </div>
                {sheet.thumbnail_url && <img src={sheet.thumbnail_url} alt="" style={{ width: "100%", borderRadius: "10px", marginBottom: "16px" }} />}

                <h5 style={{ color: colors.accent }}>Manual Settings</h5>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "18px" }}>
                    <div><small style={{ color: colors.accent }}><i className="fa-solid fa-stopwatch"></i> Shutter Speed</small><div>{sheet.shutter_min}/{sheet.shutter_max}</div></div>
                    <div><small style={{ color: colors.accent }}><i className="fa-solid fa-gauge"></i> ISO</small><div>{sheet.iso_min}-{sheet.iso_max}</div></div>
                    <div><small style={{ color: colors.accent }}><i className="fa-regular fa-circle"></i> Aperture</small><div>f{sheet.aperture_min}-f{sheet.aperture_max}</div></div>
                </div>

                <h5 style={{ color: colors.accent }}>Essential Settings</h5>
                {[["Lens", sheet.lens], ["Camera", sheet.camera], ["White Balance", sheet.white_balance], ["In Camera Noise Reduction", sheet.noise_reduction]].map(([label, value]) => (
                    value ? (
                        <div key={label} style={{ marginBottom: "12px" }}>
                            <small style={{ color: colors.accent, display: "block" }}>{label}</small>
                            <span style={{ fontSize: "13px" }}>{value}</span>
                        </div>
                    ) : null
                ))}
                {sheet.notes && (
                    <div style={{ marginBottom: "16px" }}>
                        <small style={{ color: colors.accent }}>Notes</small>
                        <ul style={{ paddingLeft: "18px", fontSize: "13px" }}>
                            {sheet.notes.split("\n").filter(Boolean).map((n, i) => <li key={i}>{n}</li>)}
                        </ul>
                    </div>
                )}

                {(sheet.tips || []).length > 0 && (
                    <>
                        <h5 style={{ color: colors.accent }}>Tips</h5>
                        <small style={{ color: colors.accent }}>Top Tips</small>
                        <ul style={{ paddingLeft: "18px", fontSize: "13px" }}>
                            {sheet.tips.map((t, i) => <li key={i}>{t}</li>)}
                        </ul>
                    </>
                )}

                {(sheet.accessories || []).length > 0 && (
                    <div style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", margin: "16px 0" }}>
                        <h5 style={{ color: colors.accent, marginTop: 0 }}>Accessories</h5>
                        {sheet.accessories.map((a, i) => <div key={i} style={{ padding: "6px 0", fontSize: "13px" }}><i className="fa-solid fa-check" style={{ color: colors.accent, marginRight: "8px" }}></i>{a}</div>)}
                    </div>
                )}

                {(sheet.tags || []).length > 0 && (
                    <div style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", marginBottom: "20px" }}>
                        <h5 style={{ color: colors.accent, marginTop: 0 }}>Tags</h5>
                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                            {sheet.tags.map((t, i) => <span key={i} style={{ background: colors.accent, color: "#fff", borderRadius: "10px", padding: "4px 12px", fontSize: "11px" }}>{t}</span>)}
                        </div>
                    </div>
                )}

                <div style={{ marginBottom: "20px" }}>
                    <button type="button" style={primaryBtn}>Save</button>
                </div>
            </div>
        </div>
    );
}

export default CheatSheetDetail;
