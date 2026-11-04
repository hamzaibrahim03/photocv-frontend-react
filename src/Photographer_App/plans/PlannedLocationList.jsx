import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, fabStyle } from "../shell/mobileStyles";

function PlannedLocationList() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [locations, setLocations] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/planned-locations");
                setLocations(response.data?.data?.data || response.data?.data || []);
            } catch (error) {
                console.error("Planned locations load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const toggleVisited = async (id) => {
        const loc = locations.find((l) => l.id === id);
        const nextVisited = !loc.visited;
        setLocations((prev) => prev.map((l) => (l.id === id ? { ...l, visited: nextVisited } : l)));
        try {
            await apiClient.put(`/planned-locations/${id}`, { visited: nextVisited });
        } catch (error) {
            console.error("Toggle visited error:", error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this planned location?")) return;
        try {
            await apiClient.delete(`/planned-locations/${id}`);
            setLocations((prev) => prev.filter((l) => l.id !== id));
        } catch (error) {
            console.error("Delete location error:", error);
        }
    };

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title="Planned Location" />
            <div style={{ padding: "0 20px" }}>
                <div style={{ position: "relative", marginBottom: "16px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                </div>
                {locations.length === 0 ? (
                    <p style={{ color: "#999" }}>No planned locations found.</p>
                ) : (
                    locations.map((loc) => (
                        <div key={loc.id} style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: "18px" }}>
                            <img src={loc.feature_image || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "160px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ padding: "14px" }}>
                                <strong style={{ color: colors.text }}>{loc.title}</strong>
                                <div style={{ color: colors.accent, fontSize: "12px", margin: "2px 0 6px" }}>{loc.location}</div>
                                <p style={{ color: "#999", fontSize: "12px" }}>{loc.description}</p>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
                                    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: colors.text }}>
                                        <input type="checkbox" checked={!!loc.visited} onChange={() => toggleVisited(loc.id)} /> {loc.visited ? "Visited" : "Not Visited"}
                                    </label>
                                    <div style={{ display: "flex", gap: "12px", color: colors.accent }}>
                                        <button type="button" onClick={() => handleDelete(loc.id)} style={{ background: "none", border: "none", color: colors.accent }}><i className="fa-regular fa-trash-can"></i></button>
                                        <button type="button" onClick={() => navigate(`/photographer-app/plans/locations/add?id=${loc.id}`)} style={{ background: colors.accent, color: "#fff", border: "none", borderRadius: "50%", width: "28px", height: "28px" }}><i className="fa-solid fa-pen"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
            <button type="button" onClick={() => navigate("/photographer-app/plans/locations/add")} style={fabStyle}><i className="fa-solid fa-plus"></i></button>
        </div>
    );
}

export default PlannedLocationList;
