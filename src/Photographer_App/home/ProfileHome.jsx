import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import TopHeader from "../shell/TopHeader";
import BottomNav from "../shell/BottomNav";
import SideNavDrawer from "../shell/SideNavDrawer";
import { page, colors, card } from "../shell/mobileStyles";

function ProfileHome() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [profile, setProfile] = useState(null);
    const [sales, setSales] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const [dash, salesRes] = await Promise.all([
                    apiClient.get("/Photographer/dashboard"),
                    apiClient.get("/Photographer/sales").catch(() => ({ data: { data: [] } })),
                ]);
                setProfile(dash.data?.data || dash.data || null);
                const saleList = salesRes.data?.data?.sales || salesRes.data?.data || [];
                setSales(Array.isArray(saleList) ? saleList.slice(0, 4) : []);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    const galleries = profile?.galleries || [];
    const qrValue = `${profile?.username || "username"}.photo.cv`;

    return (
        <div style={page}>
            <TopHeader onMenu={() => setMenuOpen(true)} />
            <SideNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

            <div style={{ padding: "16px 20px" }}>
                <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
                    <div style={{ flex: 1, background: colors.accent, borderRadius: "12px", padding: "16px", color: "#fff" }}>
                        <i className="fa-regular fa-image"></i>
                        <div style={{ fontSize: "22px", fontWeight: 700, marginTop: "6px" }}>{profile?.photoCount ?? 0}</div>
                        <small>My Photos</small>
                    </div>
                    <div style={{ flex: 1, background: colors.dark, borderRadius: "12px", padding: "16px", color: "#fff" }}>
                        <i className="fa-regular fa-heart"></i>
                        <div style={{ fontSize: "22px", fontWeight: 700, marginTop: "6px" }}>{(profile?.likesCount ?? 0) + (profile?.commentsCount ?? 0)}</div>
                        <small>Interactions</small>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h3 style={{ margin: 0, color: colors.text }}>My Portfolio</h3>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/photos"); }} style={{ color: colors.accent, fontSize: "13px" }}>View All</a>
                </div>
                <div style={{ display: "flex", gap: "10px", overflowX: "auto", marginBottom: "20px" }}>
                    {galleries.slice(0, 4).map((g) => (
                        <div key={g.id} style={{ position: "relative", width: "160px", height: "110px", flexShrink: 0, borderRadius: "10px", overflow: "hidden" }}>
                            <img src={g.photos?.[0]?.thumb_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(0deg, rgba(0,0,0,0.6), transparent)", color: "#fff", padding: "6px 8px", fontSize: "12px" }}>
                                {g.gallery_name}
                                <div style={{ fontSize: "10px" }}>{g.comments_count ?? 3} <i className="fa-regular fa-comment"></i> {g.likes_count ?? 8} <i className="fa-solid fa-heart"></i></div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h3 style={{ margin: 0, color: colors.text }}>My Gallery</h3>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/photos"); }} style={{ color: colors.accent, fontSize: "13px" }}>View All</a>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "20px" }}>
                    {galleries.slice(0, 6).map((g) => (
                        <div key={g.id} style={{ position: "relative", aspectRatio: "1", borderRadius: "8px", overflow: "hidden" }}>
                            <img src={g.photos?.[0]?.thumb_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ position: "absolute", bottom: "4px", left: "4px", color: "#fff", fontSize: "10px" }}>{g.gallery_name}</div>
                        </div>
                    ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <h3 style={{ margin: 0, color: colors.text }}>My Sales</h3>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate("/photographer-app/sales"); }} style={{ color: colors.accent, fontSize: "13px" }}>View All</a>
                </div>
                {sales.map((item) => (
                    <div key={item.id} style={{ ...card, display: "flex", gap: "12px" }}>
                        <img src={item.image || "/placeholder.jpg"} alt="" style={{ width: "70px", height: "70px", borderRadius: "8px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                        <div style={{ flex: 1 }}>
                            <strong style={{ color: colors.text }}>{item.title}</strong>
                            <div style={{ color: colors.accent, fontSize: "13px" }}>&pound; {item.price}</div>
                            <button type="button" onClick={() => navigate(`/photographer-app/sales/${item.id}`)} style={{ marginTop: "4px", background: colors.accent, color: "#fff", border: "none", borderRadius: "16px", padding: "4px 14px", fontSize: "12px" }}>View Details</button>
                        </div>
                    </div>
                ))}

                <h3 style={{ color: colors.text, margin: "20px 0 10px" }}>Photo Requests</h3>
                {[1, 2].map((i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                        <img src="/placeholder.jpg" alt="" style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
                        <div style={{ flex: 1 }}>
                            <strong style={{ fontSize: "13px", color: colors.text }}>Requested your photo</strong>
                        </div>
                        <button type="button" style={{ background: colors.accent, color: "#fff", border: "none", borderRadius: "14px", padding: "5px 12px", fontSize: "12px" }}>Accept</button>
                        <button type="button" style={{ background: "#fff", color: colors.accent, border: `1px solid ${colors.accent}`, borderRadius: "14px", padding: "5px 12px", fontSize: "12px" }}>Reject</button>
                    </div>
                ))}

                <h3 style={{ color: colors.text, margin: "20px 0 10px" }}>My QR Code</h3>
                <div style={{ textAlign: "center" }}>
                    <div style={{ width: "160px", height: "160px", background: "#fff", border: `1px solid ${colors.border}`, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <i className="fa-solid fa-qrcode" style={{ fontSize: "90px", color: colors.accent }}></i>
                    </div>
                    <small style={{ color: "#999" }}>{qrValue}</small>
                </div>
            </div>

            <BottomNav active="home" />
        </div>
    );
}

export default ProfileHome;
