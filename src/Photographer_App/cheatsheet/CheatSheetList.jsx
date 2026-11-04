import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import TopHeader from "../shell/TopHeader";
import BottomNav from "../shell/BottomNav";
import SideNavDrawer from "../shell/SideNavDrawer";
import { page, colors, fabStyle } from "../shell/mobileStyles";

function CheatSheetList() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [sheets, setSheets] = useState([]);
    const [openTips, setOpenTips] = useState({});

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/cheat-sheets");
                const list = response.data?.data?.sheets || response.data?.data || [];
                setSheets(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Cheat sheets load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <TopHeader onMenu={() => setMenuOpen(true)} />
            <SideNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

            <div style={{ display: "flex", justifyContent: "space-around", borderBottom: `1px solid ${colors.border}`, padding: "14px 0" }}>
                <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/gear"); }} style={{ color: "#999", textDecoration: "none" }}>Gears</a>
                <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/learning"); }} style={{ color: "#999", textDecoration: "none" }}>Learning</a>
                <span style={{ color: colors.accent, fontWeight: 600, borderBottom: `2px solid ${colors.accent}`, paddingBottom: "12px" }}>Cheat Sheet</span>
            </div>

            <div style={{ padding: "16px 20px" }}>
                <div style={{ position: "relative", marginBottom: "14px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                </div>
                <select style={{ width: "100%", padding: "10px", borderRadius: "8px", border: `1px solid ${colors.border}`, marginBottom: "16px" }}>
                    <option>All Categories</option>
                </select>
                <h3 style={{ color: colors.text }}>Cheat Sheet</h3>

                {sheets.length === 0 ? (
                    <p style={{ color: "#999" }}>No cheat sheets yet.</p>
                ) : (
                    sheets.map((sheet) => (
                        <div key={sheet.id} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", overflow: "hidden", marginBottom: "16px" }}>
                            <div style={{ position: "relative" }} onClick={() => navigate(`/photographer-app/cheatsheet/${sheet.id}`)}>
                                <img src={sheet.thumbnail_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "160px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                <button type="button" style={{ position: "absolute", top: "8px", right: "8px", background: "rgba(0,0,0,0.4)", color: "#fff", border: "none", borderRadius: "4px", width: "26px", height: "26px" }}><i className="fa-solid fa-ellipsis-vertical"></i></button>
                            </div>
                            <div style={{ padding: "14px" }}>
                                <strong style={{ color: colors.text }}>{sheet.title}</strong>
                                <p style={{ color: "#999", fontSize: "13px", margin: "4px 0 10px" }}>{(sheet.description || "").slice(0, 90)}{sheet.description?.length > 90 ? "..." : ""}</p>
                                <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
                                    <span style={{ flex: 1, background: colors.accent, color: "#fff", borderRadius: "8px", padding: "6px", textAlign: "center", fontSize: "11px" }}><i className="fa-solid fa-gauge"></i><br />ISO {sheet.iso_min ?? 400}</span>
                                    <span style={{ flex: 1, background: colors.accent, color: "#fff", borderRadius: "8px", padding: "6px", textAlign: "center", fontSize: "11px" }}><i className="fa-solid fa-stopwatch"></i><br />1/{sheet.shutter_max ?? 1200}s</span>
                                    <span style={{ flex: 1, background: colors.accent, color: "#fff", borderRadius: "8px", padding: "6px", textAlign: "center", fontSize: "11px" }}><i className="fa-regular fa-circle"></i><br />f/{sheet.aperture_min ?? 2.8}</span>
                                </div>
                                <div onClick={() => setOpenTips((p) => ({ ...p, [sheet.id]: !p[sheet.id] }))} style={{ display: "flex", justifyContent: "space-between", color: colors.text, fontSize: "13px", cursor: "pointer" }}>
                                    Top Tips <i className={`fa-solid fa-chevron-${openTips[sheet.id] ? "up" : "down"}`}></i>
                                </div>
                                {openTips[sheet.id] && (
                                    <ul style={{ paddingLeft: "16px", margin: "8px 0 0", fontSize: "12px", color: colors.accent }}>
                                        {(sheet.tips || []).slice(0, 3).map((t, i) => <li key={i}>{t}</li>)}
                                    </ul>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            <button type="button" onClick={() => navigate("/photographer-app/cheatsheet/add")} style={fabStyle}><i className="fa-solid fa-plus"></i></button>
            <BottomNav active="learning" />
        </div>
    );
}

export default CheatSheetList;
