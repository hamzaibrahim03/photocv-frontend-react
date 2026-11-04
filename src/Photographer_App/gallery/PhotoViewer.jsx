import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import { page, colors } from "../shell/mobileStyles";

function PhotoViewer() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [photos, setPhotos] = useState([]);
    const [infoOpen, setInfoOpen] = useState(false);
    const [newComment, setNewComment] = useState("");

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/member-admin/profile/portfolio");
                const galleries = response.data?.data?.galleries || [];
                const flat = galleries.flatMap((g) => g.photos || []);
                setPhotos(flat);
            } catch (error) {
                console.error("Photo viewer load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const current = photos.find((p) => String(p.id) === String(id)) || photos[0];

    const postComment = async () => {
        if (!newComment.trim() || !current) return;
        try {
            await apiClient.post(`/photos/${current.id}/comments`, { body: newComment.trim() });
            setNewComment("");
        } catch (error) {
            console.error("Post comment error:", error);
        }
    };

    if (isLoading) return <Loader show={true} />;
    if (!current) return <div style={page}><p style={{ padding: "20px", color: "#999" }}>Photo not found.</p></div>;

    const exif = current.exif || {};

    return (
        <div style={{ ...page, paddingBottom: 0, background: "#000", minHeight: "100vh" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", color: "#fff" }}>
                <button type="button" onClick={() => navigate(-1)} style={{ background: "none", border: "none", color: "#fff", fontSize: "18px" }}><i className="fa-solid fa-arrow-left"></i></button>
                <strong>{current.title}</strong>
                <div style={{ display: "flex", gap: "16px" }}>
                    <button type="button" onClick={() => setInfoOpen((v) => !v)} style={{ background: "none", border: "none", color: "#fff" }}><i className="fa-regular fa-circle-question"></i></button>
                    <button type="button" style={{ background: "none", border: "none", color: "#fff" }}><i className="fa-solid fa-ellipsis-vertical"></i></button>
                </div>
            </div>

            <div style={{ position: "relative" }}>
                <img src={current.image_url || current.thumb_url || "/placeholder.jpg"} alt={current.title} style={{ width: "100%" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                <button type="button" style={{ position: "absolute", top: "50%", left: "10px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.3)", color: "#fff", border: "none", borderRadius: "50%", width: "32px", height: "32px" }}><i className="fa-solid fa-chevron-left"></i></button>
                <button type="button" style={{ position: "absolute", top: "50%", right: "10px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.3)", color: "#fff", border: "none", borderRadius: "50%", width: "32px", height: "32px" }}><i className="fa-solid fa-chevron-right"></i></button>
            </div>

            <div style={{ display: "flex", gap: "8px", overflowX: "auto", padding: "10px 20px" }}>
                {photos.map((p) => (
                    <img key={p.id} src={p.thumb_url || "/placeholder.jpg"} alt="" onClick={() => navigate(`/photographer-app/photos/${p.id}`)} style={{ width: "54px", height: "54px", objectFit: "cover", borderRadius: "6px", flexShrink: 0, cursor: "pointer", opacity: p.id === current.id ? 1 : 0.6, border: p.id === current.id ? `2px solid ${colors.accent}` : "none" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                ))}
            </div>

            {infoOpen && (
                <div style={{ position: "fixed", inset: 0, zIndex: 40, display: "flex", alignItems: "flex-end" }}>
                    <div onClick={() => setInfoOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />
                    <div style={{ position: "relative", background: "#fff", width: "100%", maxWidth: "430px", margin: "0 auto", borderRadius: "16px 16px 0 0", padding: "16px 20px 24px", maxHeight: "70vh", overflowY: "auto" }}>
                        <div style={{ display: "flex", justifyContent: "flex-end" }}>
                            <button type="button" onClick={() => setInfoOpen(false)} style={{ background: "none", border: "none", fontSize: "16px" }}><i className="fa-solid fa-xmark"></i></button>
                        </div>
                        <strong style={{ color: colors.text }}>EXIF Details</strong>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", margin: "12px 0 20px" }}>
                            {[["fa-camera", "Camera", exif.camera_model], ["fa-up-right-and-down-left-from-center", "Focal Length", exif.focal_length], ["fa-circle-notch", "Lens", exif.lens], ["fa-gear", "Aperture", exif.aperture], ["fa-stopwatch", "Shutter Speed", exif.shutter_speed], ["fa-gauge", "ISO", exif.iso]].map(([icon, label, value]) => (
                                <div key={label}>
                                    <small style={{ color: "#999" }}><i className={`fa-solid ${icon}`}></i> {label}</small>
                                    <div style={{ color: colors.text, fontSize: "13px" }}>{value || "-"}</div>
                                </div>
                            ))}
                        </div>

                        <strong style={{ color: colors.text }}>Comments</strong>
                        <div style={{ margin: "10px 0" }}>
                            {(current.comments || []).map((c, i) => (
                                <div key={i} style={{ marginBottom: "10px" }}>
                                    <strong style={{ fontSize: "13px", color: colors.text }}>{c.user?.name || c.uploaded_by?.username}</strong>
                                    <span style={{ fontSize: "11px", color: "#999", marginLeft: "8px" }}>{c.time_ago || ""}</span>
                                    <p style={{ fontSize: "13px", color: colors.text, margin: "2px 0 0" }}>{c.body || c.comment}</p>
                                </div>
                            ))}
                            {(current.comments || []).length === 0 && <p style={{ color: "#999", fontSize: "13px" }}>No comments yet.</p>}
                        </div>

                        <div style={{ display: "flex", gap: "8px", alignItems: "center", borderTop: `1px solid ${colors.border}`, paddingTop: "12px" }}>
                            <input type="text" placeholder="Write a comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} style={{ flex: 1, border: "none", outline: "none" }} />
                            <button type="button" onClick={postComment} style={{ background: colors.accent, color: "#fff", border: "none", borderRadius: "14px", padding: "6px 16px", fontSize: "13px" }}>Post</button>
                        </div>

                        <div style={{ display: "flex", gap: "20px", marginTop: "16px" }}>
                            <span style={{ color: colors.accent }}><i className="fa-solid fa-heart"></i> {current.likes_count ?? 43}</span>
                            <span style={{ color: colors.text }}><i className="fa-regular fa-comment"></i> {(current.comments || []).length}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PhotoViewer;
