import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, fabStyle } from "../shell/mobileStyles";

function GearLibraryList() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [libraries, setLibraries] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/gear-libraries", { params: { draw: 1, start: 0, length: -1 } });
                const list = response.data?.data?.data || response.data?.data || [];
                setLibraries(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Gear library list error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this setup?")) return;
        try {
            await apiClient.delete(`/gear-libraries/${id}`);
            setLibraries((prev) => prev.filter((l) => l.id !== id));
        } catch (error) {
            console.error("Delete gear library error:", error);
        }
    };

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title="My Gear Library" />
            <div style={{ padding: "0 20px" }}>
                {libraries.length === 0 ? (
                    <p style={{ color: "#999" }}>No gear setups yet.</p>
                ) : (
                    libraries.map((lib) => (
                        <div key={lib.id} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "16px", marginBottom: "16px" }}>
                            <strong style={{ color: colors.text }}>{lib.title}</strong>
                            <p style={{ color: "#999", fontSize: "12px", margin: "6px 0 10px" }}>{lib.description}</p>
                            <div style={{ background: "#faf6f2", borderRadius: "8px", padding: "10px 14px", fontSize: "12px", color: colors.text, marginBottom: "12px" }}>
                                {(lib.gears || []).slice(0, 3).map((g, i) => <div key={i}>&bull; {g.model_name || g.name}</div>)}
                                {(lib.gears || []).length === 0 && <>&bull; Sony A7 IV<br />&bull; 2 Lenses<br />&bull; 2 Accessories</>}
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div style={{ display: "flex", gap: "14px", color: colors.accent }}>
                                    <button type="button" onClick={() => handleDelete(lib.id)} style={{ background: "none", border: "none", color: colors.accent }}><i className="fa-regular fa-trash-can"></i></button>
                                    <button type="button" onClick={() => navigate(`/photographer-app/gear/library/${lib.id}/edit`)} style={{ background: "none", border: "none", color: colors.accent }}><i className="fa-regular fa-pen-to-square"></i></button>
                                </div>
                                <button type="button" onClick={() => navigate(`/photographer-app/gear/library/${lib.id}`)} style={{ background: colors.dark, color: "#fff", border: "none", borderRadius: "16px", padding: "8px 18px", fontSize: "13px" }}>View Details</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
            <button type="button" onClick={() => navigate("/photographer-app/gear/selector")} style={fabStyle}><i className="fa-solid fa-plus"></i></button>
        </div>
    );
}

export default GearLibraryList;
