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

function EventsDashboard() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [events, setEvents] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/member-admin/events");
                const list = response.data?.data?.events || response.data?.data || [];
                setEvents(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Events dashboard error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    const today = events[0];
    const upcoming = events.slice(1, 4);

    return (
        <div style={page}>
            <TopHeader onMenu={() => setMenuOpen(true)} />
            <SideNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

            <div style={{ display: "flex", gap: "20px", padding: "16px 20px 0" }}>
                {["Plans", "Events", "Competitions", "Bookings"].map((t) => (
                    <a key={t} href="#" onClick={(e) => { e.preventDefault(); navigate(t === "Events" ? "/photographer-app/events" : t === "Competitions" ? "/photographer-app/competitions" : t === "Bookings" ? "/photographer-app/bookings" : "/photographer-app/plans"); }} style={{ color: t === "Events" ? colors.accent : "#999", fontWeight: t === "Events" ? 600 : 400, textDecoration: "none", borderBottom: t === "Events" ? `2px solid ${colors.accent}` : "none", paddingBottom: "10px" }}>{t}</a>
                ))}
            </div>

            <div style={{ padding: "16px 20px" }}>
                <div style={{ position: "relative", marginBottom: "14px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                    <i className="fa-regular fa-calendar" onClick={() => navigate("/photographer-app/events-calendar")} style={{ position: "absolute", right: "14px", top: "13px", color: colors.accent, cursor: "pointer" }}></i>
                </div>
                <select style={{ width: "100%", padding: "10px", borderRadius: "8px", border: `1px solid ${colors.border}`, marginBottom: "16px" }}><option>All Clubs</option></select>

                <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                    <div style={{ flex: 1, background: colors.accent, borderRadius: "10px", padding: "14px", color: "#fff" }}>
                        <small>Total Events</small>
                        <div style={{ fontSize: "26px", fontWeight: 700 }}>{events.length}</div>
                    </div>
                    <div style={{ flex: 1, background: colors.dark, borderRadius: "10px", padding: "14px", color: "#fff" }}>
                        <small>Next Event</small>
                        <div style={{ fontSize: "26px", fontWeight: 700 }}>02 <span style={{ fontSize: "11px", fontWeight: 400 }}>days to go</span></div>
                    </div>
                </div>

                {today && (
                    <>
                        <h4 style={{ color: colors.text }}>Today</h4>
                        <div onClick={() => navigate(`/photographer-app/events/${today.id}`)} style={{ position: "relative", borderRadius: "12px", overflow: "hidden", marginBottom: "20px", cursor: "pointer" }}>
                            <img src={today.featured_thumb_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "160px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <span style={{ position: "absolute", top: "10px", left: "10px", background: "#fff", borderRadius: "8px", padding: "4px 10px", fontSize: "12px", fontWeight: 700, textAlign: "center" }}>{new Date(today.event_date).getDate()}<br /><span style={{ fontWeight: 400, fontSize: "10px" }}>{new Date(today.event_date).toLocaleDateString("en-US", { month: "short" }).toUpperCase()}</span></span>
                            <div style={{ background: "#fff", padding: "14px" }}>
                                <strong style={{ color: colors.text }}>{today.name}</strong>
                                <div style={{ color: colors.accent, fontSize: "12px", margin: "4px 0" }}>{today.club?.club_name}</div>
                                <small style={{ color: "#999" }}><i className="fa-regular fa-calendar"></i> {formatDate(today.event_date)}</small>
                                <div><button type="button" style={{ marginTop: "8px", background: colors.accent, color: "#fff", border: "none", borderRadius: "16px", padding: "5px 16px", fontSize: "12px" }}>View Details</button></div>
                            </div>
                        </div>
                    </>
                )}
                <h4 style={{ color: colors.text }}>Upcoming Events</h4>
                {upcoming.map((ev) => (
                    <div key={ev.id} onClick={() => navigate(`/photographer-app/events/${ev.id}`)} style={{ ...card, display: "flex", gap: "10px", cursor: "pointer" }}>
                        <img src={ev.featured_thumb_url || "/placeholder.jpg"} alt="" style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                        <div>
                            <strong style={{ color: colors.text, fontSize: "13px" }}>{ev.name}</strong>
                            <div style={{ color: colors.accent, fontSize: "11px" }}>{ev.club?.club_name}</div>
                        </div>
                    </div>
                ))}
            </div>
            <BottomNav active="home" />
        </div>
    );
}

export default EventsDashboard;
