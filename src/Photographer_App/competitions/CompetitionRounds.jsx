import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors } from "../shell/mobileStyles";

function formatDateTime(date) {
    if (!date) return "-";
    const d = new Date(date);
    return `${d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })} ${d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`;
}

function CompetitionRounds() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [rounds, setRounds] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/get-joined-competition");
                const list = response.data?.data?.rounds || response.data?.data || [];
                setRounds(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Competition rounds load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title="My Competition Entries" />
            <div style={{ padding: "0 20px" }}>
                {rounds.length === 0 ? (
                    <p style={{ color: "#999" }}>No competition rounds yet.</p>
                ) : (
                    rounds.map((round) => {
                        const status = round.status || round.round_status || "open";
                        const ready = status.toLowerCase() === "ready" || round.entries_submitted >= round.entries_required;
                        return (
                            <div key={round.id} style={{ background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", borderRadius: "12px", padding: "16px", marginBottom: "16px" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                    <strong style={{ color: colors.accent, fontSize: "13px" }}>{round.competition?.name || round.name || "Competition Round"}</strong>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "8px 0 14px" }}>
                                    <span style={{ fontSize: "11px", background: "#efe6dd", color: colors.tan, borderRadius: "10px", padding: "3px 10px", textTransform: "capitalize" }}>{status}</span>
                                    <span style={{ fontSize: "12px", color: colors.text }}>{round.entries_submitted ?? 0}/{round.entries_required ?? 0} entries</span>
                                    {ready && <span style={{ fontSize: "11px", background: "#d6f0da", color: "#2f7d4f", borderRadius: "10px", padding: "3px 10px", marginLeft: "auto" }}>Ready</span>}
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                                    <div><small style={{ color: colors.accent, fontWeight: 600 }}>Opens</small><div style={{ fontSize: "12px" }}>{formatDateTime(round.opens_at || round.start_date)}</div></div>
                                    <div><small style={{ color: colors.accent, fontWeight: 600 }}>Closes</small><div style={{ fontSize: "12px" }}>{formatDateTime(round.closes_at || round.submission_deadline)}</div></div>
                                    <div><small style={{ color: colors.accent, fontWeight: 600 }}>Judging Opens</small><div style={{ fontSize: "12px" }}>{formatDateTime(round.judging_start_date)}</div></div>
                                    <div><small style={{ color: colors.accent, fontWeight: 600 }}>Judging Closes</small><div style={{ fontSize: "12px" }}>{formatDateTime(round.judging_end_date)}</div></div>
                                </div>
                                <div style={{ display: "flex", gap: "10px" }}>
                                    <button type="button" onClick={() => navigate("/photographer-app/competitions/entries")} style={{ flex: 1, background: "#fff", border: `1px solid ${colors.border}`, color: colors.text, borderRadius: "16px", padding: "8px", fontSize: "13px" }}>View Entries</button>
                                    {!ready && <button type="button" onClick={() => navigate(`/photographer-app/competitions/${round.competition?.id}/upload`)} style={{ flex: 1, background: colors.accent, color: "#fff", border: "none", borderRadius: "16px", padding: "8px", fontSize: "13px" }}>Submit</button>}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}

export default CompetitionRounds;
