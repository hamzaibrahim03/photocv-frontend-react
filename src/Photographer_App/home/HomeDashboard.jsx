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

function HomeDashboard() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [profile, setProfile] = useState(null);
    const [events, setEvents] = useState([]);
    const [competitions, setCompetitions] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const [dash, ev, comp] = await Promise.all([
                    apiClient.get("/Photographer/dashboard"),
                    apiClient.get("/member-admin/events").catch(() => ({ data: { data: [] } })),
                    apiClient.get("/member-admin/competitions").catch(() => ({ data: { data: [] } })),
                ]);
                setProfile(dash.data?.data || dash.data || null);
                const evList = ev.data?.data?.events || ev.data?.data || [];
                setEvents(Array.isArray(evList) ? evList.slice(0, 1) : []);
                const compList = comp.data?.data?.competitions || comp.data?.data || [];
                setCompetitions(Array.isArray(compList) ? compList.slice(0, 2) : []);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    const photos = profile?.galleries || [];
    const interests = profile?.interests || [];

    return (
        <div style={page}>
            <TopHeader onMenu={() => setMenuOpen(true)} />
            <SideNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

            <div style={{ padding: "16px 20px" }}>
                <div style={{ position: "relative", marginBottom: "16px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                </div>

                {interests.length > 0 && (
                    <div style={{ display: "flex", gap: "14px", overflowX: "auto", marginBottom: "20px" }}>
                        {interests.map((i) => (
                            <div key={i.id} style={{ textAlign: "center", flexShrink: 0, width: "64px" }}>
                                <img src={i.image || "/placeholder.jpg"} alt="" style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                <div style={{ fontSize: "10px", color: colors.text, marginTop: "4px" }}>{i.title || i.topic_name}</div>
                            </div>
                        ))}
                    </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h3 style={{ margin: 0, color: colors.text }}>Upcoming Events</h3>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/events"); }} style={{ color: colors.accent, fontSize: "13px" }}>View All</a>
                </div>
                {events.length === 0 ? (
                    <p style={{ color: "#999", fontSize: "13px" }}>No upcoming events.</p>
                ) : (
                    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                        {events.map((ev) => (
                            <div key={ev.id} onClick={() => navigate(`/photographer-app/events/${ev.id}`)} style={{ position: "relative", flex: 1, height: "140px", borderRadius: "12px", overflow: "hidden", cursor: "pointer" }}>
                                <img src={ev.featured_thumb_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(0deg, rgba(0,0,0,0.7), transparent)", color: "#fff", padding: "10px" }}>
                                    <small>{formatDate(ev.event_date)}</small>
                                    <div style={{ fontWeight: 600 }}>{ev.name}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h3 style={{ margin: 0, color: colors.text }}>My Photos</h3>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/photos"); }} style={{ color: colors.accent, fontSize: "13px" }}>View All</a>
                </div>
                {photos.length === 0 ? (
                    <div style={{ ...card, textAlign: "center", padding: "30px" }}>
                        <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#f5eef0", color: colors.accent, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
                            <i className="fa-regular fa-image"></i>
                        </div>
                        <strong style={{ color: colors.text }}>No photos yet</strong>
                        <p style={{ color: "#999", fontSize: "13px", margin: "4px 0 0" }}>Upload your first photo to get started</p>
                    </div>
                ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "20px" }}>
                        {photos.slice(0, 3).map((g) => (
                            <div key={g.id} style={{ position: "relative", aspectRatio: "1", borderRadius: "8px", overflow: "hidden" }} onClick={() => navigate("/photographer-app/photos")}>
                                <img src={g.photos?.[0]?.thumb_url || g.featured_image || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                <span style={{ position: "absolute", bottom: "4px", left: "4px", color: "#fff", fontSize: "10px", textShadow: "0 1px 2px rgba(0,0,0,0.6)" }}>
                                    {g.likes_count ?? 10} <i className="fa-solid fa-heart"></i> {g.comments_count ?? 3} <i className="fa-solid fa-comment"></i>
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h3 style={{ margin: 0, color: colors.text }}>Competitions</h3>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/competitions"); }} style={{ color: colors.accent, fontSize: "13px" }}>View All</a>
                </div>
                {competitions.length === 0 ? (
                    <p style={{ color: "#999", fontSize: "13px" }}>No competitions yet.</p>
                ) : (
                    competitions.map((comp) => (
                        <div key={comp.id} style={card}>
                            <div style={{ display: "flex", gap: "10px" }}>
                                <img src={comp.featured_thumb_url || "/placeholder.jpg"} alt="" style={{ width: "70px", height: "70px", borderRadius: "8px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                <div style={{ flex: 1 }}>
                                    <strong style={{ color: colors.text, fontSize: "14px" }}>{comp.name}</strong>
                                    <div style={{ fontSize: "12px", color: colors.accent, margin: "4px 0" }}>{formatDate(comp.start_date)}</div>
                                    <p style={{ fontSize: "12px", color: "#999", margin: 0 }}>Join us for an engaging Zoom lecture that brings learning directly to you.</p>
                                    <button type="button" onClick={() => navigate(`/photographer-app/competitions/${comp.id}`)} style={{ marginTop: "8px", background: colors.accent, color: "#fff", border: "none", borderRadius: "16px", padding: "5px 16px", fontSize: "12px" }}>View Details</button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <BottomNav active="home" />
        </div>
    );
}

export default HomeDashboard;
