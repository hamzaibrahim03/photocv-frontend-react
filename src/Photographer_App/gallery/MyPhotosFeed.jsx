import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import TopHeader from "../shell/TopHeader";
import BottomNav from "../shell/BottomNav";
import SideNavDrawer from "../shell/SideNavDrawer";
import { page, colors, getUser } from "../shell/mobileStyles";

function formatDate(date) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "long" });
}

function MyPhotosFeed() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [optionsFor, setOptionsFor] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [photos, setPhotos] = useState([]);
    const user = getUser();

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/member-admin/profile/portfolio");
                const galleries = response.data?.data?.galleries || [];
                const flat = galleries.flatMap((g) => (g.photos || []).map((p) => ({ ...p, gallery_name: g.gallery_name })));
                setPhotos(flat);
            } catch (error) {
                console.error("My photos feed load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this photo?")) return;
        try {
            await apiClient.delete(`/gallery-photo/${id}`);
            setPhotos((prev) => prev.filter((p) => p.id !== id));
        } catch (error) {
            console.error("Delete photo error:", error);
        } finally {
            setOptionsFor(null);
        }
    };

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <TopHeader onMenu={() => setMenuOpen(true)} />
            <SideNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px 0" }}>
                <div style={{ position: "relative", flex: 1, marginRight: "10px" }}>
                    <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "14px", top: "13px", color: "#bbb" }}></i>
                    <input type="search" placeholder="Search" style={{ width: "100%", padding: "11px 14px 11px 38px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                </div>
                <button type="button" onClick={() => navigate("/photographer-app/photos/new")} style={{ background: "#fff", border: `1px solid ${colors.border}`, borderRadius: "8px", width: "40px", height: "40px" }}><i className="fa-regular fa-image"></i><i className="fa-solid fa-plus" style={{ fontSize: "8px", marginLeft: "-4px" }}></i></button>
            </div>

            <div style={{ padding: "16px 20px" }}>
                {photos.length === 0 ? (
                    <p style={{ color: "#999", textAlign: "center" }}>No photos yet.</p>
                ) : (
                    photos.map((photo) => (
                        <div key={photo.id} style={{ marginBottom: "20px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                                <img src={user.profile_image_url || "/placeholder.jpg"} alt="" style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }} />
                                <div style={{ flex: 1 }}>
                                    <strong style={{ fontSize: "13px", color: colors.text }}>{user.first_name} {user.last_name}</strong>
                                    <div style={{ fontSize: "11px", color: "#999" }}>Photographer</div>
                                </div>
                                <button type="button" onClick={() => setOptionsFor(photo.id)} style={{ background: "none", border: "none", color: "#999" }}><i className="fa-solid fa-ellipsis-vertical"></i></button>
                            </div>
                            <img src={photo.thumb_url || photo.image_url || "/placeholder.jpg"} alt={photo.title} onClick={() => navigate(`/photographer-app/photos/${photo.id}`)} style={{ width: "100%", borderRadius: "10px", cursor: "pointer" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px" }}>
                                <div style={{ display: "flex", gap: "16px", color: colors.text, fontSize: "13px" }}>
                                    <span><i className="fa-regular fa-heart"></i> {photo.likes_count ?? 10}</span>
                                    <span><i className="fa-regular fa-comment"></i> {photo.comments_count ?? 3}</span>
                                </div>
                                <i className="fa-solid fa-qrcode" style={{ color: "#999" }}></i>
                            </div>
                            <small style={{ color: "#999" }}>{formatDate(photo.created_at)}</small>
                        </div>
                    ))
                )}
            </div>

            {optionsFor && (
                <div style={{ position: "fixed", inset: 0, zIndex: 40, display: "flex", alignItems: "flex-end" }}>
                    <div onClick={() => setOptionsFor(null)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
                    <div style={{ position: "relative", background: "#fff", width: "100%", maxWidth: "430px", margin: "0 auto", borderRadius: "16px 16px 0 0", padding: "16px 20px 24px" }}>
                        <div style={{ width: "36px", height: "4px", background: "#ddd", borderRadius: "2px", margin: "0 auto 16px" }} />
                        {[["Edit", "fa-pen"], ["Share", "fa-share-nodes"], ["Save", "fa-bookmark"]].map(([label, icon]) => (
                            <div key={label} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 0", color: colors.text }}>
                                <i className={`fa-regular ${icon}`}></i> {label}
                            </div>
                        ))}
                        <div onClick={() => handleDelete(optionsFor)} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 0", color: colors.accent, cursor: "pointer" }}>
                            <i className="fa-regular fa-trash-can"></i> Delete
                        </div>
                    </div>
                </div>
            )}

            <BottomNav active="gallery" />
        </div>
    );
}

export default MyPhotosFeed;
