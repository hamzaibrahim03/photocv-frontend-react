import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import TopHeader from "../shell/TopHeader";
import BottomNav from "../shell/BottomNav";
import SideNavDrawer from "../shell/SideNavDrawer";
import { page, colors, fabStyle } from "../shell/mobileStyles";

const STATUS_COLORS = { confirmed: "#8fd19e", tentative: "#f3d478", completed: "#9fb8dd", cancelled: "#f0a6a6" };

function BookingsCalendar() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [bookings, setBookings] = useState([]);
    const today = new Date();
    const [month, setMonth] = useState(today.getMonth());
    const [year, setYear] = useState(today.getFullYear());

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/booking");
                const list = response.data?.data?.bookings || response.data?.data || [];
                setBookings(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Bookings load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const byDay = useMemo(() => {
        const map = {};
        bookings.forEach((b) => {
            if (!b.event_date) return;
            const d = new Date(b.event_date);
            if (d.getMonth() === month && d.getFullYear() === year) {
                map[d.getDate()] = map[d.getDate()] || [];
                map[d.getDate()].push(b);
            }
        });
        return map;
    }, [bookings, month, year]);

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <TopHeader onMenu={() => setMenuOpen(true)} />
            <SideNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

            <div style={{ padding: "16px 20px" }}>
                <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                    <div style={{ flex: 1, background: colors.accent, borderRadius: "10px", padding: "14px", color: "#fff" }}>
                        <small>Total Events</small>
                        <div style={{ fontSize: "26px", fontWeight: 700 }}>{bookings.length}</div>
                    </div>
                    <div style={{ flex: 1, background: colors.dark, borderRadius: "10px", padding: "14px", color: "#fff" }}>
                        <small>Next Event</small>
                        <div style={{ fontSize: "26px", fontWeight: 700 }}>02 <span style={{ fontSize: "11px", fontWeight: 400 }}>days to go</span></div>
                    </div>
                </div>

                <div style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", padding: "16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                        <button type="button" onClick={() => setMonth((m) => (m === 0 ? (setYear((y) => y - 1), 11) : m - 1))} style={{ background: "none", border: "none" }}><i className="fa-solid fa-chevron-left"></i></button>
                        <strong>{new Date(year, month).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</strong>
                        <button type="button" onClick={() => setMonth((m) => (m === 11 ? (setYear((y) => y + 1), 0) : m + 1))} style={{ background: "none", border: "none" }}><i className="fa-solid fa-chevron-right"></i></button>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px", fontSize: "11px", color: "#999", textAlign: "center", marginBottom: "6px" }}>
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d}>{d}</div>)}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }}>
                        {cells.map((d, i) => {
                            const dayBookings = d ? byDay[d] : null;
                            const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                            return (
                                <div key={i} onClick={() => d && navigate(`/photographer-app/bookings/day/${year}-${month + 1}-${d}`)} style={{ aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", background: isToday ? "#c9ecd0" : "transparent", fontSize: "12px", color: colors.text, cursor: d ? "pointer" : "default" }}>
                                    {d && (
                                        <div style={{ position: "relative" }}>
                                            {d}
                                            {dayBookings && <span style={{ position: "absolute", bottom: "-6px", left: "50%", transform: "translateX(-50%)", width: "4px", height: "4px", borderRadius: "50%", background: STATUS_COLORS[dayBookings[0].booking_status] || colors.accent }} />}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    <div style={{ display: "flex", gap: "12px", marginTop: "14px", fontSize: "10px", color: "#999", flexWrap: "wrap" }}>
                        {Object.entries(STATUS_COLORS).map(([label, c]) => (
                            <span key={label} style={{ display: "flex", alignItems: "center", gap: "4px", textTransform: "capitalize" }}>
                                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: c }} /> {label}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <button type="button" onClick={() => navigate("/photographer-app/bookings/add")} style={fabStyle}>
                <i className="fa-solid fa-plus"></i>
            </button>

            <BottomNav active="calendar" />
        </div>
    );
}

export default BookingsCalendar;
