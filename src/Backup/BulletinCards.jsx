import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Loader from "../extra/LoaderAll";

const API_BASE = "http://rytonlocal-staging.cameraclub.website:8000/api/v1";

const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
});

function formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function BulletinCards() {
    const navigate = useNavigate();
    const [notices, setNotices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const response = await fetch(`${API_BASE}/notices`, { headers: authHeaders() });
                const json = await response.json();
                const list = json?.data?.original?.data || json?.data || [];
                setNotices(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Bulletins load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={{ padding: "40px", background: "#f5f0eb", minHeight: "100vh" }}>
            <h2 style={{ color: "#4c4036", marginBottom: "24px" }}>Bulletins</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(440px, 1fr))", gap: "24px" }}>
                {notices.length === 0 ? (
                    <p style={{ color: "#99816b" }}>No bulletins yet.</p>
                ) : (
                    notices.map((notice) => (
                        <div key={notice.id} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", display: "flex", overflow: "hidden" }}>
                            <img src={notice.featured_image || "/placeholder.jpg"} alt={notice.title} style={{ width: "160px", height: "160px", objectFit: "cover", flexShrink: 0 }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ padding: "16px", flex: 1, display: "flex", flexDirection: "column" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                    <div>
                                        <h5 style={{ margin: 0, color: "#4c4036" }}>{notice.title || "Untitled Notice"}</h5>
                                        <small style={{ color: "#99816b" }}>{formatDate(notice.created_at)}</small>
                                    </div>
                                    <div style={{ display: "flex", gap: "8px", color: "#99816b" }}>
                                        <i className="fa-regular fa-comment"></i>
                                        <i className="fa-solid fa-camera"></i>
                                        <i className="fa-solid fa-share-nodes"></i>
                                        <i className="fa-regular fa-calendar"></i>
                                    </div>
                                </div>
                                <p style={{ color: "#777", fontSize: "13px", margin: "10px 0", flex: 1 }} dangerouslySetInnerHTML={{ __html: notice.description || "No description provided." }} />
                                <div style={{ display: "flex", gap: "10px" }}>
                                    <button type="button" className="btn" id="e-view" onClick={() => navigate(`/notices/${notice.id}`)}>View</button>
                                    <button type="button" className="btn" id="e-edit" onClick={() => navigate(`/notices/${notice.id}/edit`)}>Edit</button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default BulletinCards;
