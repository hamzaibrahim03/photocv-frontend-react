import { useEffect, useState } from "react";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors } from "../shell/mobileStyles";

function formatFileSize(bytes) {
    if (!bytes) return "";
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
}

function MyCompetitionEntries() {
    const [isLoading, setIsLoading] = useState(true);
    const [entries, setEntries] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/get-joined-competition");
                const list = response.data?.data?.entries || response.data?.data || [];
                setEntries(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("My entries load error:", error);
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
                {entries.length === 0 ? (
                    <p style={{ color: "#999" }}>No entries yet.</p>
                ) : (
                    entries.map((entry) => (
                        <div key={entry.id} style={{ background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", borderRadius: "12px", padding: "16px", marginBottom: "16px" }}>
                            <strong style={{ color: colors.accent, fontSize: "13px" }}>{entry.competition?.name || "Competition Round"}</strong>
                            <img src={entry.entry_image_thumb || entry.entry_image_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "10px", margin: "10px 0" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                                <div><small style={{ color: colors.accent, fontWeight: 600 }}>Round</small><div style={{ fontSize: "13px" }}>{entry.round || "Round 1"}</div></div>
                                <div><small style={{ color: colors.accent, fontWeight: 600 }}>Entry</small><div style={{ fontSize: "13px" }}>{entry.entry_number || "Entry 1"}</div></div>
                            </div>
                            <small style={{ color: colors.accent, fontWeight: 600 }}>Image Title</small>
                            <div style={{ fontSize: "13px", marginBottom: "10px" }}>{entry.entry_image_title}</div>
                            <small style={{ color: colors.accent, fontWeight: 600 }}>Image Info</small>
                            <div style={{ fontSize: "13px", marginBottom: "14px" }}>
                                Resolution: {entry.dpi || 300} DPI<br />
                                {entry.image_width && entry.image_height ? `${entry.image_width} x ${entry.image_height}` : "1024 x 1024"} {entry.file_size ? `(${formatFileSize(entry.file_size)})` : ""}
                            </div>
                            <div style={{ display: "flex", gap: "10px" }}>
                                <button type="button" style={{ flex: 1, background: "#fff", border: `1px solid ${colors.border}`, color: colors.text, borderRadius: "16px", padding: "8px" }}><i className="fa-regular fa-pen-to-square"></i> Edit</button>
                                <button type="button" style={{ flex: 1, background: "#fff", border: `1px solid ${colors.accent}`, color: colors.accent, borderRadius: "16px", padding: "8px" }}><i className="fa-regular fa-trash-can"></i> Delete</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default MyCompetitionEntries;
