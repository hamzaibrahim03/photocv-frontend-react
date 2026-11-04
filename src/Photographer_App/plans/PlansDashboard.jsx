import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import TopHeader from "../shell/TopHeader";
import BottomNav from "../shell/BottomNav";
import SideNavDrawer from "../shell/SideNavDrawer";
import { page, colors } from "../shell/mobileStyles";

function PlansDashboard() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [locations, setLocations] = useState([]);
    const [dayOuts, setDayOuts] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const [locRes, dayRes] = await Promise.all([
                    apiClient.get("/planned-locations"),
                    apiClient.get("/planned-day-outs"),
                ]);
                setLocations(locRes.data?.data?.data || locRes.data?.data || []);
                setDayOuts(dayRes.data?.data?.data || dayRes.data?.data || []);
            } catch (error) {
                console.error("Plans dashboard load error:", error);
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

            <div style={{ display: "flex", gap: "20px", padding: "16px 20px 0" }}>
                {["Plans", "Events", "Competitions", "Bookings"].map((t) => (
                    <a key={t} href="#" onClick={(e) => { e.preventDefault(); navigate(t === "Plans" ? "/photographer-app/plans" : t === "Events" ? "/photographer-app/events" : t === "Competitions" ? "/photographer-app/competitions" : "/photographer-app/bookings"); }} style={{ color: t === "Plans" ? colors.accent : "#999", fontWeight: t === "Plans" ? 600 : 400, textDecoration: "none", borderBottom: t === "Plans" ? `2px solid ${colors.accent}` : "none", paddingBottom: "10px" }}>{t}</a>
                ))}
            </div>

            <div style={{ padding: "16px 20px" }}>
                <div style={{ position: "relative", marginBottom: "16px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h3 style={{ margin: 0, color: colors.text }}>Planned Locations</h3>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/plans/locations"); }} style={{ color: colors.accent, fontSize: "13px" }}>View All</a>
                </div>
                <div style={{ display: "flex", gap: "10px", overflowX: "auto", marginBottom: "20px" }}>
                    {locations.slice(0, 4).map((loc) => (
                        <div key={loc.id} style={{ width: "220px", flexShrink: 0, background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", overflow: "hidden" }}>
                            <img src={loc.feature_image || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "110px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ padding: "10px" }}>
                                <strong style={{ fontSize: "13px", color: colors.text }}>{loc.title}</strong>
                                <div style={{ color: colors.accent, fontSize: "11px" }}>{loc.location}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h3 style={{ margin: 0, color: colors.text }}>My Planned Day out</h3>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/plans/dayouts"); }} style={{ color: colors.accent, fontSize: "13px" }}>View All</a>
                </div>
                <div style={{ display: "flex", gap: "10px", overflowX: "auto" }}>
                    {dayOuts.slice(0, 4).map((d) => (
                        <div key={d.id} style={{ width: "260px", flexShrink: 0, background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "14px" }}>
                            <strong style={{ fontSize: "13px", color: colors.text }}>{d.title}</strong>
                            {d.location && <div style={{ fontSize: "11px", color: colors.accent, marginTop: "6px" }}><i className="fa-solid fa-location-dot"></i> {d.location}</div>}
                            <div style={{ fontSize: "11px", color: "#999", marginTop: "6px" }}>{d.status || "Upcoming"}</div>
                        </div>
                    ))}
                </div>
            </div>
            <BottomNav active="home" />
        </div>
    );
}

export default PlansDashboard;
