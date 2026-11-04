import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, fabStyle } from "../shell/mobileStyles";

function formatDateTime(date) {
    if (!date) return "";
    const d = new Date(date);
    return `${d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}\n${d.toLocaleDateString("en-US", { weekday: "short" })}. ${d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })} p.m.`;
}

function PlannedDayOutList() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [dayOuts, setDayOuts] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/planned-day-outs");
                setDayOuts(response.data?.data?.data || response.data?.data || []);
            } catch (error) {
                console.error("Planned day outs load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this plan?")) return;
        try {
            await apiClient.delete(`/planned-day-outs/${id}`);
            setDayOuts((prev) => prev.filter((d) => d.id !== id));
        } catch (error) {
            console.error("Delete day out error:", error);
        }
    };

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title="My Planned Day out" />
            <div style={{ padding: "0 20px" }}>
                <div style={{ position: "relative", marginBottom: "16px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                </div>
                {dayOuts.length === 0 ? (
                    <p style={{ color: "#999" }}>No planned day outs yet.</p>
                ) : (
                    dayOuts.map((d) => (
                        <div key={d.id} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", marginBottom: "16px" }}>
                            <strong style={{ color: colors.text }}>{d.title}</strong>
                            {d.photography_description && (
                                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${colors.border}`, fontSize: "12px" }}>
                                    <span style={{ color: "#999" }}><i className="fa-regular fa-clipboard" style={{ color: colors.accent }}></i> {d.photography_description}</span>
                                </div>
                            )}
                            {d.planned_date && (
                                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${colors.border}`, fontSize: "12px" }}>
                                    <span style={{ color: colors.accent }}><i className="fa-regular fa-clock"></i> {formatDateTime(d.planned_date)}</span>
                                </div>
                            )}
                            {d.location && (
                                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${colors.border}`, fontSize: "12px" }}>
                                    <span style={{ color: colors.accent }}><i className="fa-solid fa-location-dot"></i> {d.location}</span>
                                </div>
                            )}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
                                <span style={{ fontSize: "12px", color: colors.text, textTransform: "capitalize" }}>{d.status || "Upcoming"}</span>
                                <div style={{ display: "flex", gap: "12px" }}>
                                    <button type="button" onClick={() => handleDelete(d.id)} style={{ background: "none", border: "none", color: colors.accent }}><i className="fa-regular fa-trash-can"></i></button>
                                    <button type="button" onClick={() => navigate(`/photographer-app/plans/dayouts/add?id=${d.id}`)} style={{ background: colors.accent, color: "#fff", border: "none", borderRadius: "50%", width: "28px", height: "28px" }}><i className="fa-solid fa-pen"></i></button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
            <button type="button" onClick={() => navigate("/photographer-app/plans/dayouts/add")} style={fabStyle}><i className="fa-solid fa-plus"></i></button>
        </div>
    );
}

export default PlannedDayOutList;
