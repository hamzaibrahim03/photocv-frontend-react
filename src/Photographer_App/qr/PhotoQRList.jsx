import { useEffect, useState } from "react";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, getUser } from "../shell/mobileStyles";

function PhotoQRList() {
    const [isLoading, setIsLoading] = useState(true);
    const [photos, setPhotos] = useState([]);
    const user = getUser();
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || "Kamran Chohdry";

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/member-admin/profile/portfolio");
                const galleries = response.data?.data?.galleries || [];
                setPhotos(galleries.flatMap((g) => (g.photos || []).map((p) => ({ ...p, gallery_name: g.gallery_name }))).slice(0, 6));
            } catch (error) {
                console.error("Photo QR list load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title="Photo QR" />
            <div style={{ padding: "0 20px" }}>
                {photos.length === 0 ? <p style={{ color: "#999" }}>No photos yet.</p> : photos.map((photo) => (
                    <div key={photo.id} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", marginBottom: "16px" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <img src={user.profile_image_url || "/placeholder.jpg"} alt="" style={{ width: "34px", height: "34px", borderRadius: "50%" }} />
                                <div>
                                    <strong style={{ fontSize: "13px", color: colors.text }}>{photo.gallery_name || "Buildings"}</strong>
                                    <div style={{ fontSize: "11px", color: "#999" }}>{name}</div>
                                </div>
                            </div>
                            <button type="button" style={{ background: "#fff", border: `1px solid ${colors.border}`, color: colors.text, borderRadius: "16px", padding: "5px 12px", fontSize: "11px" }}><i className="fa-solid fa-share-nodes"></i> Share</button>
                        </div>
                        <img src={photo.thumb_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "160px", objectFit: "cover", borderRadius: "10px" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PhotoQRList;
