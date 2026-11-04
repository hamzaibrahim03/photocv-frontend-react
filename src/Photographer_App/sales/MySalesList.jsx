import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, fabStyle } from "../shell/mobileStyles";

function MySalesList() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [sales, setSales] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/Photographer/sales");
                const list = response.data?.data?.sales || response.data?.data || [];
                setSales(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("My sales load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title="My Sales" />
            <div style={{ padding: "0 20px" }}>
                <div style={{ position: "relative", marginBottom: "14px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                </div>
                <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
                    <select style={{ flex: 1, padding: "10px", borderRadius: "8px", border: `1px solid ${colors.border}` }}><option>- Select -</option></select>
                    <select style={{ flex: 1, padding: "10px", borderRadius: "8px", border: `1px solid ${colors.border}` }}><option>- Select -</option></select>
                </div>

                {sales.length === 0 ? (
                    <p style={{ color: "#999" }}>No items for sale yet.</p>
                ) : (
                    sales.map((item) => (
                        <div key={item.id} style={{ display: "flex", gap: "12px", marginBottom: "18px" }}>
                            <img src={item.image_url || "/placeholder.jpg"} alt="" style={{ width: "80px", height: "80px", borderRadius: "10px", objectFit: "cover", background: "#f0ece7" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ flex: 1 }}>
                                <strong style={{ color: colors.text }}>{item.title}</strong>
                                <div style={{ color: colors.accent, fontSize: "13px" }}>&pound; {item.price}</div>
                                <p style={{ fontSize: "12px", color: "#999", margin: "4px 0 8px" }}>Join us for an engaging Zoom lecture that brings learning directly to you.</p>
                                <button type="button" onClick={() => navigate(`/photographer-app/sales/${item.id}`)} style={{ background: colors.accent, color: "#fff", border: "none", borderRadius: "16px", padding: "5px 16px", fontSize: "12px" }}>View Details</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
            <button type="button" onClick={() => navigate("/photographer-app/sales/add")} style={fabStyle}><i className="fa-solid fa-plus"></i></button>
        </div>
    );
}

export default MySalesList;
