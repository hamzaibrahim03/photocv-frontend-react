import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import TopHeader from "../shell/TopHeader";
import BottomNav from "../shell/BottomNav";
import SideNavDrawer from "../shell/SideNavDrawer";
import { page, colors, card } from "../shell/mobileStyles";

function formatDate(date) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

function CompetitionsDashboard() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [tab, setTab] = useState("comps");
    const [isLoading, setIsLoading] = useState(true);
    const [competitions, setCompetitions] = useState([]);
    const [entries, setEntries] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const [compRes, entriesRes] = await Promise.all([
                    apiClient.get("/member-admin/competitions"),
                    apiClient.get("/get-joined-competition").catch(() => ({ data: { data: [] } })),
                ]);
                const list = compRes.data?.data?.competitions || compRes.data?.data || [];
                setCompetitions(Array.isArray(list) ? list : []);
                const entryList = entriesRes.data?.data || [];
                setEntries(Array.isArray(entryList) ? entryList : []);
            } catch (error) {
                console.error("Competitions dashboard load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    const today = competitions[0];
    const upcoming = competitions.slice(1, 4);

    return (
        <div style={page}>
            <TopHeader onMenu={() => setMenuOpen(true)} />
            <SideNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

            <div style={{ display: "flex", gap: "20px", padding: "16px 20px 0" }}>
                {["Plans", "Events", "Competitions", "Bookings"].map((t) => (
                    <a key={t} href="#" onClick={(e) => { e.preventDefault(); navigate(t === "Competitions" ? "/photographer-app/competitions" : t === "Events" ? "/photographer-app/events" : t === "Bookings" ? "/photographer-app/bookings" : "/photographer-app/plans"); }} style={{ color: t === "Competitions" ? colors.accent : "#999", fontWeight: t === "Competitions" ? 600 : 400, textDecoration: "none", borderBottom: t === "Competitions" ? `2px solid ${colors.accent}` : "none", paddingBottom: "10px" }}>{t}</a>
                ))}
            </div>

            <div style={{ padding: "16px 20px" }}>
                <div style={{ position: "relative", marginBottom: "14px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                    <i className="fa-regular fa-calendar" onClick={() => navigate("/photographer-app/competitions-calendar")} style={{ position: "absolute", right: "14px", top: "13px", color: colors.accent, cursor: "pointer" }}></i>
                </div>
                <select style={{ width: "100%", padding: "10px", borderRadius: "8px", border: `1px solid ${colors.border}`, marginBottom: "16px" }}><option>All Clubs</option></select>

                <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
                    <div style={{ flex: 1, background: colors.accent, borderRadius: "10px", padding: "14px", color: "#fff" }}>
                        <small>Total Competitions</small>
                        <div style={{ fontSize: "26px", fontWeight: 700 }}>{competitions.length}</div>
                    </div>
                    <div style={{ flex: 1, background: colors.dark, borderRadius: "10px", padding: "14px", color: "#fff" }}>
                        <small>Next Competition</small>
                        <div style={{ fontSize: "26px", fontWeight: 700 }}>02 <span style={{ fontSize: "11px", fontWeight: 400 }}>days to go</span></div>
                    </div>
                </div>

                <div style={{ display: "flex", background: "#f2ece6", borderRadius: "10px", padding: "4px", marginBottom: "18px" }}>
                    {[["comps", "Competitions"], ["entries", "My Entries"]].map(([key, label]) => (
                        <button key={key} type="button" onClick={() => setTab(key)} style={{ flex: 1, background: tab === key ? "#fff" : "transparent", border: "none", borderRadius: "8px", padding: "8px", fontSize: "13px", color: colors.text }}>{label}</button>
                    ))}
                </div>

                {tab === "comps" ? (
                    <>
                        {today && (
                            <>
                                <h4 style={{ color: colors.text }}>Today</h4>
                                <div onClick={() => navigate(`/photographer-app/competitions/${today.id}`)} style={{ position: "relative", borderRadius: "12px", overflow: "hidden", marginBottom: "20px", cursor: "pointer" }}>
                                    <img src={today.featured_thumb_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "160px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                    <span style={{ position: "absolute", top: "10px", left: "10px", background: "#fff", borderRadius: "8px", padding: "4px 10px", fontSize: "12px", fontWeight: 700, textAlign: "center" }}>{new Date(today.start_date).getDate()}<br /><span style={{ fontWeight: 400, fontSize: "10px" }}>{new Date(today.start_date).toLocaleDateString("en-US", { month: "short" }).toUpperCase()}</span></span>
                                    <div style={{ background: "#fff", padding: "14px" }}>
                                        <strong style={{ color: colors.text }}>{today.name}</strong>
                                        <div style={{ color: colors.accent, fontSize: "12px", margin: "4px 0" }}>{today.club?.club_name}</div>
                                        <small style={{ color: "#999" }}><i className="fa-regular fa-calendar"></i> {formatDate(today.start_date)}</small>
                                        <div><button type="button" style={{ marginTop: "8px", background: colors.accent, color: "#fff", border: "none", borderRadius: "16px", padding: "5px 16px", fontSize: "12px" }}>View Details</button></div>
                                    </div>
                                </div>
                            </>
                        )}
                        <h4 style={{ color: colors.text }}>Upcoming Competitions</h4>
                        {upcoming.map((comp) => (
                            <div key={comp.id} onClick={() => navigate(`/photographer-app/competitions/${comp.id}`)} style={{ ...card, display: "flex", gap: "10px", cursor: "pointer" }}>
                                <img src={comp.featured_thumb_url || "/placeholder.jpg"} alt="" style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                <div>
                                    <strong style={{ color: colors.text, fontSize: "13px" }}>{comp.name}</strong>
                                    <div style={{ color: colors.accent, fontSize: "11px" }}>{comp.club?.club_name}</div>
                                </div>
                            </div>
                        ))}
                    </>
                ) : (
                    entries.length === 0 ? <p style={{ color: "#999" }}>No entries yet.</p> : entries.map((e) => (
                        <div key={e.id} onClick={() => navigate(`/photographer-app/competitions/rounds`)} style={card}>
                            <strong style={{ color: colors.accent }}>{e.competition?.name}</strong>
                        </div>
                    ))
                )}
            </div>

            <BottomNav active="home" />
        </div>
    );
}

export default CompetitionsDashboard;
