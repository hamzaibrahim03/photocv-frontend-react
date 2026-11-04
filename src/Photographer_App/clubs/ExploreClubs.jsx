import { useEffect, useState } from "react";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, inputStyle } from "../shell/mobileStyles";

function ExploreClubs() {
    const [tab, setTab] = useState("explore");
    const [isLoading, setIsLoading] = useState(true);
    const [exploreClubs, setExploreClubs] = useState([]);
    const [joinedClubs, setJoinedClubs] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        async function load() {
            try {
                const [exploreRes, joinedRes] = await Promise.all([
                    apiClient.get("/public/directory/clubs", { params: { limit: 24 } }),
                    apiClient.get("/account/clubs", { params: { per_page: 24 } }),
                ]);
                setExploreClubs(exploreRes.data?.data || []);
                setJoinedClubs(joinedRes.data?.data?.data || joinedRes.data?.data || []);
            } catch (error) {
                console.error("Clubs load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    const joinedIds = new Set(joinedClubs.map((c) => c.id));
    const list = tab === "explore" ? exploreClubs.filter((c) => c.name?.toLowerCase().includes(search.toLowerCase())) : joinedClubs;

    return (
        <div style={page}>
            <BackHeader title="Clubs" />
            <div style={{ padding: "0 20px" }}>
                <div style={{ display: "flex", gap: "20px", borderBottom: `1px solid ${colors.border}`, marginBottom: "16px" }}>
                    {[["explore", "Explore Clubs"], ["joined", "Joined Clubs"]].map(([key, label]) => (
                        <button key={key} type="button" onClick={() => setTab(key)} style={{ background: "none", border: "none", color: tab === key ? colors.accent : "#999", fontWeight: tab === key ? 600 : 400, borderBottom: tab === key ? `2px solid ${colors.accent}` : "none", paddingBottom: "10px" }}>{label}</button>
                    ))}
                </div>

                <div style={{ position: "relative", marginBottom: "14px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} style={{ ...inputStyle, paddingLeft: "38px" }} />
                </div>

                {tab === "explore" && (
                    <button type="button" style={{ background: "#fff", border: `1px solid ${colors.accent}`, color: colors.accent, borderRadius: "18px", padding: "8px 18px", fontSize: "13px", marginBottom: "16px" }}>
                        <i className="fa-solid fa-location-dot"></i> Show Nearest Clubs
                    </button>
                )}

                {list.length === 0 ? (
                    <p style={{ color: "#999" }}>{tab === "explore" ? "No clubs found." : "You haven't joined any clubs yet."}</p>
                ) : (
                    list.map((club) => (
                        <div key={club.id} style={{ display: "flex", gap: "12px", marginBottom: "18px" }}>
                            <img src={club.cover || club.cover_image || "/placeholder.jpg"} alt="" style={{ width: "90px", height: "90px", borderRadius: "10px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ flex: 1 }}>
                                <strong style={{ color: colors.text }}>{club.name}</strong>
                                <div style={{ color: colors.accent, fontSize: "12px" }}>Est. {club.established || "2019"}</div>
                                <p style={{ fontSize: "12px", color: "#999", margin: "4px 0 10px" }}>{club.tagline || club.description || "Join us for an engaging Zoom lecture that brings learning directly to you."}</p>
                                <div style={{ display: "flex", gap: "8px" }}>
                                    {tab === "explore" && !joinedIds.has(club.id) && (
                                        <button type="button" style={{ background: colors.accent, color: "#fff", border: "none", borderRadius: "16px", padding: "6px 16px", fontSize: "12px" }}>Join Club</button>
                                    )}
                                    <button type="button" style={{ background: "#fff", border: `1px solid ${colors.accent}`, color: colors.accent, borderRadius: "16px", padding: "6px 16px", fontSize: "12px" }}>View Details</button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default ExploreClubs;
