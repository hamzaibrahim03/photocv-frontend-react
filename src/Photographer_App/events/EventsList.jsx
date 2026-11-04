import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors } from "../shell/mobileStyles";

function formatDate(date) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

const FILTERS = ["All", "Virtual", "In-Person", "In a Studio", "Walk"];

function EventsList() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [events, setEvents] = useState([]);
    const [filter, setFilter] = useState("All");

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/member-admin/events");
                const list = response.data?.data?.events || response.data?.data || [];
                setEvents(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Events list error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const visible = useMemo(() => (filter === "All" ? events : events.filter((e) => e.event_type?.toLowerCase().includes(filter.toLowerCase()))), [events, filter]);

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title="Events" />
            <div style={{ padding: "0 20px" }}>
                <div style={{ position: "relative", marginBottom: "14px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                </div>
                <select style={{ width: "100%", padding: "10px", borderRadius: "8px", border: `1px solid ${colors.border}`, marginBottom: "14px" }}><option>All Clubs</option></select>
                <div style={{ display: "flex", gap: "8px", overflowX: "auto", marginBottom: "16px" }}>
                    {FILTERS.map((f) => (
                        <button key={f} type="button" onClick={() => setFilter(f)} style={{ whiteSpace: "nowrap", background: filter === f ? colors.accent : "#fff", color: filter === f ? "#fff" : colors.text, border: `1px solid ${filter === f ? colors.accent : colors.border}`, borderRadius: "16px", padding: "6px 16px", fontSize: "12px" }}>{f}</button>
                    ))}
                </div>
                {visible.map((ev) => (
                    <div key={ev.id} onClick={() => navigate(`/photographer-app/events/${ev.id}`)} style={{ display: "flex", gap: "12px", marginBottom: "18px", cursor: "pointer" }}>
                        <img src={ev.featured_thumb_url || "/placeholder.jpg"} alt="" style={{ width: "70px", height: "70px", borderRadius: "8px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                        <div style={{ flex: 1 }}>
                            <strong style={{ color: colors.text }}>{ev.name}</strong>
                            <div style={{ color: colors.accent, fontSize: "12px" }}>{ev.club?.club_name}</div>
                            <small style={{ color: "#999" }}><i className="fa-regular fa-calendar"></i> {formatDate(ev.event_date)}</small>
                            <p style={{ fontSize: "12px", color: "#999", margin: "4px 0" }}>Join us for an engaging Zoom lecture that brings learning directly to you.</p>
                            <button type="button" style={{ background: colors.accent, color: "#fff", border: "none", borderRadius: "16px", padding: "5px 16px", fontSize: "12px" }}>View Details</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default EventsList;
