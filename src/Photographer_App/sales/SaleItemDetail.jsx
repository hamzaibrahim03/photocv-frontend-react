import { useEffect, useState } from "react";
import { useParams } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors } from "../shell/mobileStyles";

function SaleItemDetail() {
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [item, setItem] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get(`/Photographer/sales/${id}`);
                setItem(response.data?.data || response.data || null);
            } catch (error) {
                console.error("Sale item detail error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        if (id) load();
    }, [id]);

    if (isLoading) return <Loader show={true} />;
    if (!item) return <div style={page}><BackHeader title="Item Detail" /><p style={{ padding: "20px", color: "#999" }}>Not found.</p></div>;

    return (
        <div style={page}>
            <BackHeader title="Item Detail" />
            <div style={{ padding: "0 20px" }}>
                <div style={{ position: "relative" }}>
                    <img src={item.image_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "12px", background: "#f0ece7" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                    <span style={{ position: "absolute", top: "10px", right: "10px", background: item.status === "sold" ? "#f0a6a6" : "#c9ecd0", color: item.status === "sold" ? "#a33" : "#2f7d4f", borderRadius: "10px", padding: "3px 12px", fontSize: "11px" }}>{item.status === "sold" ? "Sold" : "Available"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: "14px" }}>
                    <div>
                        <strong style={{ fontSize: "18px", color: colors.text }}>{item.title}</strong>
                        <div style={{ color: "#999", fontSize: "13px" }}>{item.category} | {item.condition}</div>
                    </div>
                    <strong style={{ color: colors.accent, fontSize: "18px" }}>&pound; {item.price}</strong>
                </div>
                <h5 style={{ color: colors.accent, marginTop: "20px" }}>Description</h5>
                <p style={{ color: colors.text, fontSize: "13px", whiteSpace: "pre-line" }}>{item.description}</p>
            </div>
        </div>
    );
}

export default SaleItemDetail;
