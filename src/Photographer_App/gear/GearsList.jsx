import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import TopHeader from "../shell/TopHeader";
import BottomNav from "../shell/BottomNav";
import SideNavDrawer from "../shell/SideNavDrawer";
import { page, colors, fabStyle, inputStyle } from "../shell/mobileStyles";

function GearsList() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [gears, setGears] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/gears", { params: { draw: 1, start: 0, length: -1 } });
                const list = response.data?.data?.data || response.data?.data || [];
                setGears(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Gears list error:", error);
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
                <span style={{ color: colors.accent, fontWeight: 600, borderBottom: `2px solid ${colors.accent}`, paddingBottom: "12px" }}>Gears</span>
                <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/learning"); }} style={{ color: "#999", textDecoration: "none" }}>Learning</a>
                <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/cheatsheet"); }} style={{ color: "#999", textDecoration: "none" }}>Cheat Sheet</a>
            </div>

            <div style={{ padding: "16px 20px" }}>
                <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
                    <div style={{ position: "relative", flex: 1 }}>
                        <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                        <input type="search" placeholder="Search" style={{ ...inputStyle, paddingLeft: "38px" }} />
                    </div>
                    <button type="button" onClick={() => setFiltersOpen(true)} style={{ background: "#fff", border: `1px solid ${colors.border}`, borderRadius: "8px", width: "44px" }}><i className="fa-solid fa-sliders"></i></button>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <h3 style={{ margin: 0, color: colors.text }}>All Gears</h3>
                    <button type="button" onClick={() => navigate("/photographer-app/gear/library")} style={{ background: colors.dark, color: "#fff", border: "none", borderRadius: "16px", padding: "7px 14px", fontSize: "12px" }}><i className="fa-solid fa-bars"></i> Gear Library</button>
                </div>

                {gears.length === 0 ? (
                    <p style={{ color: "#999" }}>No gear added yet.</p>
                ) : (
                    gears.map((g) => (
                        <div key={g.id} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", marginBottom: "16px" }}>
                            <img src={g.image_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "10px" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <strong style={{ display: "block", marginTop: "10px", color: colors.text }}>{g.model_name || g.title}</strong>
                            <div style={{ color: "#999", fontSize: "12px" }}>{g.serial_number}</div>
                            <div style={{ display: "flex", gap: "6px", margin: "8px 0" }}>
                                {(g.tags || [g.category, "Portraits", "Sports"]).filter(Boolean).slice(0, 3).map((t, i) => (
                                    <span key={i} style={{ background: "#fde8ec", color: colors.accent, borderRadius: "10px", padding: "3px 10px", fontSize: "11px" }}>{t}</span>
                                ))}
                            </div>
                            <p style={{ color: "#999", fontSize: "12px" }}>{g.description}</p>
                            <div style={{ display: "flex", gap: "10px" }}>
                                <button type="button" onClick={() => navigate(`/photographer-app/gear/${g.id}`)} style={{ flex: 1, background: "#fff", border: `1px solid ${colors.border}`, color: colors.text, borderRadius: "16px", padding: "8px" }}>View</button>
                                <button type="button" onClick={() => navigate(`/photographer-app/gear/${g.id}/edit`)} style={{ flex: 1, background: colors.dark, color: "#fff", border: "none", borderRadius: "16px", padding: "8px" }}>Edit</button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {filtersOpen && (
                <div style={{ position: "fixed", inset: 0, zIndex: 40, display: "flex", alignItems: "flex-end" }}>
                    <div onClick={() => setFiltersOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
                    <div style={{ position: "relative", background: "#fff", width: "100%", maxWidth: "430px", margin: "0 auto", borderRadius: "16px 16px 0 0", padding: "20px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                            <strong>Filters</strong>
                            <button type="button" onClick={() => setFiltersOpen(false)} style={{ background: "none", border: "none", fontSize: "18px" }}><i className="fa-solid fa-xmark"></i></button>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                            {["Category", "System", "Type", "Model Name"].map((label) => (
                                <div key={label}>
                                    <label style={{ fontSize: "12px" }}>{label}</label>
                                    <select style={inputStyle}><option>- Select -</option></select>
                                </div>
                            ))}
                        </div>
                        <label style={{ fontSize: "12px", marginTop: "16px", display: "block" }}>Score</label>
                        <input type="range" min="0" max="10" defaultValue="7" style={{ width: "100%", accentColor: colors.accent }} />
                        <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                            <button type="button" onClick={() => setFiltersOpen(false)} style={{ flex: 1, background: "#fff", border: `1px solid ${colors.accent}`, color: colors.accent, borderRadius: "16px", padding: "10px" }}>Clear Filters</button>
                            <button type="button" onClick={() => setFiltersOpen(false)} style={{ flex: 1, background: colors.accent, color: "#fff", border: "none", borderRadius: "16px", padding: "10px" }}>Show Filters</button>
                        </div>
                    </div>
                </div>
            )}

            <button type="button" onClick={() => navigate("/photographer-app/gear/add")} style={fabStyle}><i className="fa-solid fa-plus"></i></button>
            <BottomNav active="learning" />
        </div>
    );
}

export default GearsList;
