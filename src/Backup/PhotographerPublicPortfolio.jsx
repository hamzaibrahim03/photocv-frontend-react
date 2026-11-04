import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import Loader from "../extra/LoaderAll";

const API_BASE = "http://rytonlocal-staging.cameraclub.website:8000/api/v1";

function PhotographerPublicPortfolio() {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("All");

    useEffect(() => {
        async function load() {
            try {
                const response = await fetch(`${API_BASE}/club/public/member/${id}/galleries`);
                const json = await response.json();
                setData(json.data || null);
            } finally {
                setIsLoading(false);
            }
        }
        if (id) load();
    }, [id]);

    const member = data?.memberGalleries?.original?.data?.member || {};
    const galleries = data?.memberGalleries?.original?.data?.galleries || [];
    const allPhotos = useMemo(() => galleries.flatMap((g) => (g.photos || []).map((p) => ({ ...p, galleryName: g.gallery_name }))), [galleries]);
    const filters = useMemo(() => ["All", ...galleries.map((g) => g.gallery_name)], [galleries]);
    const visiblePhotos = activeFilter === "All" ? allPhotos : allPhotos.filter((p) => p.galleryName === activeFilter);

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={{ background: "#fff", fontFamily: "Inter, sans-serif" }}>
            <div style={{ position: "relative", background: "#1a1a1a", padding: "60px 40px", display: "flex", alignItems: "center", gap: "30px", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "20px", right: "40px", background: "#e8914a", color: "#fff", padding: "6px 14px", borderRadius: "4px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>FOLLOW ME</div>
                <img src={member.profile_image_url || "/placeholder.jpg"} alt="" style={{ width: "180px", height: "180px", objectFit: "cover", border: "4px solid #fff" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                <div>
                    <h1 style={{ color: "#fff", fontSize: "32px", fontWeight: 800, letterSpacing: "2px", margin: 0 }}>{member.first_name} {member.last_name}</h1>
                    <p style={{ color: "#ccc", fontSize: "15px", margin: "6px 0 0" }}>{member.title || "Aspiring Photographer"}</p>
                </div>
            </div>

            <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "50px 30px" }}>
                <h3 style={{ color: "#e8914a", letterSpacing: "1px" }}>WHY I LIKE PHOTOGRAPHY?</h3>
                <div style={{ display: "flex", gap: "20px", alignItems: "flex-start", marginTop: "16px" }}>
                    <div style={{ width: "120px", height: "160px", background: "#222", flexShrink: 0 }} />
                    <p style={{ color: "#555", lineHeight: 1.8 }}>
                        {member.bio || "I love photography because it allows me to capture moments, emotions, and the beauty of the world in a way that words often cannot. Through my lens, I can freeze time, tell stories, and express creativity by playing with light, composition, and perspective."}
                    </p>
                </div>

                <h3 style={{ color: "#e8914a", letterSpacing: "1px", marginTop: "50px" }}>MY GALLERY</h3>
                <div style={{ display: "flex", gap: "16px", margin: "10px 0 20px" }}>
                    {filters.map((f) => (
                        <button key={f} type="button" onClick={() => setActiveFilter(f)} style={{ background: "none", border: "none", color: activeFilter === f ? "#e8914a" : "#999", fontSize: "13px", fontWeight: activeFilter === f ? 700 : 400, cursor: "pointer", padding: 0 }}>
                            {f}
                        </button>
                    ))}
                </div>
                <div style={{ columns: 3, columnGap: "10px" }}>
                    {visiblePhotos.length === 0 ? (
                        <p style={{ color: "#999" }}>No photos yet.</p>
                    ) : (
                        visiblePhotos.map((p) => (
                            <img key={p.id} src={p.thumb_url || p.image} alt={p.title || ""} style={{ width: "100%", marginBottom: "10px", breakInside: "avoid", borderRadius: "4px" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                        ))
                    )}
                </div>

                <h3 style={{ color: "#e8914a", letterSpacing: "1px", marginTop: "50px" }}>BRANDS INTEREST</h3>
                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "14px" }}>
                    {(member.brands_interest || ["Canon", "Nikon", "Sony", "Fujifilm"]).map((b) => (
                        <span key={b} style={{ border: "1px solid #ddd", borderRadius: "20px", padding: "6px 16px", fontSize: "13px", color: "#555" }}>{b}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PhotographerPublicPortfolio;
