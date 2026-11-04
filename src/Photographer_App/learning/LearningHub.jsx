import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import TopHeader from "../shell/TopHeader";
import BottomNav from "../shell/BottomNav";
import SideNavDrawer from "../shell/SideNavDrawer";
import { page, colors, fabStyle } from "../shell/mobileStyles";

function timeAgo(date) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

const TABS = [
    { key: "notes", label: "Notes" },
    { key: "classlog", label: "Class Log" },
    { key: "interest", label: "Interest" },
    { key: "practicelog", label: "Practice Log" },
];

function LearningHub() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [tab, setTab] = useState("notes");
    const [isLoading, setIsLoading] = useState(true);
    const [notes, setNotes] = useState([]);
    const [classLogs, setClassLogs] = useState([]);
    const [interests, setInterests] = useState([]);
    const [practiceLogs, setPracticeLogs] = useState([]);

    const extractRows = (res) => res?.data?.data?.data || res?.data?.data || [];

    useEffect(() => {
        async function load() {
            try {
                const [notesRes, interestsRes, classRes, practiceImgRes, practiceDocRes] = await Promise.all([
                    apiClient.get("/cheat-sheets", { params: { draw: 1, start: 0, length: -1 } }),
                    apiClient.get("/member-admin/profile/interests-brands", { params: { draw: 1, start: 0, length: -1 } }),
                    apiClient.get("/member-admin/profile/class-logs", { params: { draw: 1, start: 0, length: -1 } }),
                    apiClient.get("/member-admin/practice-logs", { params: { type: "image", draw: 1, start: 0, length: -1 } }),
                    apiClient.get("/member-admin/practice-logs", { params: { type: "document", draw: 1, start: 0, length: -1 } }),
                ]);
                setNotes(extractRows(notesRes));
                setInterests(extractRows(interestsRes).filter((i) => i.interest));
                setClassLogs(extractRows(classRes));
                setPracticeLogs([...extractRows(practiceImgRes), ...extractRows(practiceDocRes)]);
            } catch (error) {
                console.error("Learning hub load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    const addRoutes = { notes: "/notebook", classlog: "/photographer-app/learning/classlog/add", interest: "/photographer-app/learning/interest/add", practicelog: "/photographer-app/learning/practicelog/add" };

    return (
        <div style={page}>
            <TopHeader onMenu={() => setMenuOpen(true)} />
            <SideNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

            <div style={{ display: "flex", justifyContent: "space-around", borderBottom: `1px solid ${colors.border}`, padding: "14px 0" }}>
                <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/gear"); }} style={{ color: "#999", textDecoration: "none" }}>Gears</a>
                <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/cheatsheet"); }} style={{ color: "#999", textDecoration: "none" }}>Cheat Sheet</a>
            </div>

            <div style={{ display: "flex", gap: "20px", padding: "14px 20px", overflowX: "auto", borderBottom: `1px solid ${colors.border}` }}>
                {TABS.map((t) => (
                    <button key={t.key} type="button" onClick={() => setTab(t.key)} style={{ background: "none", border: "none", whiteSpace: "nowrap", color: tab === t.key ? colors.accent : "#999", fontWeight: tab === t.key ? 600 : 400, borderBottom: tab === t.key ? `2px solid ${colors.accent}` : "none", paddingBottom: "6px" }}>{t.label}</button>
                ))}
            </div>

            <div style={{ padding: "16px 20px" }}>
                <h3 style={{ color: colors.text }}>{TABS.find((t) => t.key === tab)?.label === "Notes" ? "Notes" : TABS.find((t) => t.key === tab)?.label === "Class Log" ? "Classes Log" : TABS.find((t) => t.key === tab)?.label === "Interest" ? "Topics of Interest" : "Practice Log"}</h3>

                {tab === "notes" && (notes.length === 0 ? <p style={{ color: "#999" }}>No notes yet.</p> : notes.map((n) => (
                    <div key={n.id} onClick={() => navigate(`/photographer-app/learning/notes/${n.id}`)} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", marginBottom: "12px", cursor: "pointer", borderLeft: `3px solid ${colors.tan}` }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <strong style={{ color: colors.text }}>{n.title}</strong>
                            <button type="button" style={{ background: "none", border: "none", color: "#999" }}><i className="fa-solid fa-ellipsis-vertical"></i></button>
                        </div>
                        <p style={{ color: "#999", fontSize: "13px", margin: "6px 0 0" }}>{n.description}</p>
                    </div>
                )))}

                {tab === "classlog" && (classLogs.length === 0 ? <p style={{ color: "#999" }}>No classes logged yet.</p> : classLogs.map((cls) => (
                    <div key={cls.id} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", marginBottom: "12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <strong style={{ color: colors.text }}>{cls.title}</strong>
                            <button type="button" style={{ background: "none", border: "none", color: "#999" }}><i className="fa-solid fa-ellipsis-vertical"></i></button>
                        </div>
                        <p style={{ color: "#999", fontSize: "13px", margin: "6px 0 10px" }}>{cls.description}</p>
                        {cls.link && <div style={{ fontSize: "12px", color: colors.accent, marginBottom: "6px" }}><i className="fa-solid fa-link"></i> {cls.link}</div>}
                        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#999" }}>
                            <span><i className="fa-regular fa-calendar"></i> Start Date: {timeAgo(cls.start_date)}</span>
                            <span><i className="fa-regular fa-calendar"></i> End Date: {timeAgo(cls.end_date)}</span>
                        </div>
                    </div>
                )))}

                {tab === "interest" && (interests.length === 0 ? <p style={{ color: "#999" }}>No topics yet.</p> : (
                    <div style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                            {interests.map((topic) => (
                                <div key={topic.id} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                    <img src={topic.image_url || "/placeholder.jpg"} alt="" style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                    <span style={{ fontSize: "13px", color: colors.text }}>{topic.interest}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                {tab === "practicelog" && (practiceLogs.length === 0 ? <p style={{ color: "#999" }}>No practice sessions yet.</p> : practiceLogs.map((log) => (
                    <div key={log.id} onClick={() => navigate(`/photographer-app/learning/practicelog/${log.id}`)} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", marginBottom: "12px", cursor: "pointer" }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <strong style={{ color: colors.text }}>{log.title}</strong>
                            <button type="button" style={{ background: "none", border: "none", color: "#999" }}><i className="fa-solid fa-ellipsis-vertical"></i></button>
                        </div>
                        <p style={{ color: "#999", fontSize: "13px", margin: "6px 0 10px" }}>{log.description}</p>
                        {log.file_url && <div style={{ fontSize: "12px", color: colors.accent, marginBottom: "6px" }}><i className="fa-solid fa-link"></i> {log.file_url}</div>}
                        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#999" }}>
                            <span><i className="fa-regular fa-calendar"></i> Created: {timeAgo(log.created_at)}</span>
                            <span><i className="fa-regular fa-calendar"></i> Updated: {timeAgo(log.updated_at)}</span>
                        </div>
                    </div>
                )))}
            </div>

            <button type="button" onClick={() => navigate(addRoutes[tab])} style={fabStyle}><i className="fa-solid fa-plus"></i></button>
            <BottomNav active="learning" />
        </div>
    );
}

export default LearningHub;
