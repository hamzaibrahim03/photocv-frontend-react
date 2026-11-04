import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors } from "../shell/mobileStyles";

const HOURS = Array.from({ length: 10 }, (_, i) => 8 + i);

function DayAgenda({ type }) {
    const navigate = useNavigate();
    const { date } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [items, setItems] = useState([]);
    const endpoint = type === "competitions" ? "/member-admin/competitions" : "/member-admin/events";
    const dataKey = type === "competitions" ? "competitions" : "events";
    const dateField = type === "competitions" ? "start_date" : "event_date";

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get(endpoint);
                const list = response.data?.data?.[dataKey] || response.data?.data || [];
                setItems(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Day agenda load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, [endpoint, dataKey]);

    const current = date ? new Date(date) : new Date();
    const weekDays = useMemo(() => {
        const start = new Date(current);
        start.setDate(current.getDate() - current.getDay());
        return Array.from({ length: 7 }, (_, i) => {
            const d = new Date(start);
            d.setDate(start.getDate() + i);
            return d;
        });
    }, [current]);

    const todays = items.filter((it) => {
        const d = new Date(it[dateField]);
        return d.toDateString() === current.toDateString();
    });

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title={type === "competitions" ? "Competitions Calendar" : "Events Calendar"} />
            <div style={{ padding: "0 20px" }}>
                <div style={{ position: "relative", marginBottom: "16px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                </div>
                <div style={{ color: "#999", fontSize: "13px" }}>{current.toLocaleDateString("en-US", { month: "short", day: "2-digit" })}</div>
                <h4 style={{ color: colors.text, margin: "4px 0 14px" }}>Today {type === "competitions" ? "Competitions" : "Events"}</h4>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
                    {weekDays.map((d) => {
                        const isSelected = d.toDateString() === current.toDateString();
                        return (
                            <div key={d.toISOString()} onClick={() => navigate(`/photographer-app/${type === "competitions" ? "competitions-calendar" : "events-calendar"}/${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`)} style={{ textAlign: "center", cursor: "pointer" }}>
                                <div style={{ fontSize: "10px", color: "#999" }}>{d.toLocaleDateString("en-US", { weekday: "short" })}</div>
                                <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: isSelected ? colors.accent : "transparent", color: isSelected ? "#fff" : colors.text, display: "flex", alignItems: "center", justifyContent: "center", margin: "4px auto 0", fontSize: "13px" }}>{d.getDate()}</div>
                            </div>
                        );
                    })}
                </div>

                <div style={{ background: "#faf6f2", borderRadius: "12px", padding: "14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#999", fontSize: "12px", marginBottom: "10px" }}>
                        <span>Time</span><span>{type === "competitions" ? "Competition" : "Event"}</span>
                    </div>
                    {HOURS.map((hour) => {
                        const match = todays.find((it) => new Date(it[dateField]).getHours() === hour);
                        return (
                            <div key={hour} style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "10px 0", borderLeft: `2px solid ${match ? colors.accent : "#ddd"}`, paddingLeft: "10px", marginBottom: "4px" }}>
                                <div style={{ fontSize: "11px", color: colors.accent, width: "44px" }}>{hour % 12 === 0 ? 12 : hour % 12}:00<br />{hour < 12 ? "AM" : "PM"}</div>
                                {match && (
                                    <div onClick={() => navigate(`/photographer-app/${type}/${match.id}`)} style={{ flex: 1, background: "#f1e9e4", borderRadius: "8px", padding: "10px 12px", cursor: "pointer" }}>
                                        <strong style={{ color: colors.accent, fontSize: "13px" }}>{match.name}</strong>
                                        <div style={{ fontSize: "11px", color: "#999" }}>{match.club?.club_name || "Club"}</div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default DayAgenda;
