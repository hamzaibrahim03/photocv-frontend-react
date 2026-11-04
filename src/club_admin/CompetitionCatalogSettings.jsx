import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import NavigationRoute from "./NavigationRoute";
import HeaderRoute from "./HeaderRoute";
import apiClient from "../api/axios";
import Loader from "../extra/LoaderAll";

const CATALOG_TYPES = [
    { key: "competition_type", label: "Competition Types", subtitle: "Available Competition Types" },
    { key: "competition_theme", label: "Competition Themes", subtitle: "Available Competition Themes" },
    { key: "competition_catagories", label: "Competition Categories", subtitle: "Available Competition Categories" },
    { key: "judging_type", label: "Judging Types", subtitle: "Available Judging Types" },
    { key: "competition_voting_method", label: "Voting Methods", subtitle: "Available Voting Methods" },
    { key: "competition_result_method", label: "Result Announcement Methods", subtitle: "Available Result Announcement Methods" },
];

function CatalogTypeEditor({ typeKey, label, items, onItemsChange }) {
    const [newName, setNewName] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editingName, setEditingName] = useState("");

    const handleAdd = async () => {
        if (!newName.trim() || isSaving) return;
        setIsSaving(true);
        try {
            const response = await apiClient.post("/catalogs", { name: newName.trim(), catalog_type: typeKey });
            onItemsChange([...items, response.data]);
            setNewName("");
        } catch (error) {
            console.error("Catalog create error:", error);
            alert(error.response?.data?.message || "Unable to add item.");
        } finally {
            setIsSaving(false);
        }
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditingName(item.name || "");
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditingName("");
    };

    const handleUpdate = async (id) => {
        if (!editingName.trim() || isSaving) return;
        setIsSaving(true);
        try {
            const response = await apiClient.put(`/catalogs/${id}`, { name: editingName.trim(), catalog_type: typeKey });
            onItemsChange(items.map((item) => (item.id === id ? { ...item, ...response.data } : item)));
            cancelEdit();
        } catch (error) {
            console.error("Catalog update error:", error);
            alert(error.response?.data?.message || "Unable to update item.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this item?")) return;
        try {
            await apiClient.delete(`/catalogs/${id}`);
            onItemsChange(items.filter((item) => item.id !== id));
        } catch (error) {
            console.error("Catalog delete error:", error);
            alert(error.response?.data?.message || "Unable to delete item.");
        }
    };

    return (
        <div style={{ background: "#fff", borderRadius: '12px', boxShadow: "0 0 10px rgba(0,0,0,0.08)", padding: '26px', marginBottom: '22px' }}>
            <h5 style={{ color: "#4c4036", marginBottom: '18px' }}>{label}</h5>

            {items.length === 0 ? (
                <p className="text-muted mb-3">No items yet.</p>
            ) : (
                <div className="mb-3">
                    {items.map((item) => (
                        <div key={item.id} className="catalog-settings-row">
                            {editingId === item.id ? (
                                <input type="text" className="form-control" style={{ maxWidth: '280px' }} value={editingName} onChange={(e) => setEditingName(e.target.value)} />
                            ) : (
                                <div className="catalog-settings-label">{item.name}</div>
                            )}
                            <div className="d-flex gap-2">
                                {editingId === item.id ? (
                                    <>
                                        <button type="button" className="catalog-settings-edit-btn" disabled={isSaving} onClick={() => handleUpdate(item.id)}>Save</button>
                                        <button type="button" className="catalog-settings-edit-btn" onClick={cancelEdit}>Cancel</button>
                                    </>
                                ) : (
                                    <>
                                        <button type="button" className="catalog-settings-edit-btn" onClick={() => startEdit(item)}>Edit</button>
                                        <button type="button" className="catalog-settings-edit-btn" onClick={() => handleDelete(item.id)}>Delete</button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="d-flex gap-2">
                <input type="text" className="form-control" placeholder={`New ${label.replace(/s$/, "")}`} value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") handleAdd(); }} />
                <button type="button" className="btn" id="e-edit" disabled={isSaving} onClick={handleAdd}>Add</button>
            </div>
        </div>
    );
}

function CompetitionCatalogSettings() {
    const navigate = useNavigate();
    const { catalogType } = useParams();
    const activeType = CATALOG_TYPES.find((t) => t.key === catalogType) || null;
    const typesToShow = activeType ? [activeType] : CATALOG_TYPES;
    const [isLoading, setIsLoading] = useState(true);
    const [catalogsByType, setCatalogsByType] = useState({});
    const [competitionExtra, setCompetitionExtra] = useState({});

    useEffect(() => {
        async function load() {
            setIsLoading(true);
            try {
                const [extraRes, catalogRes] = await Promise.all([
                    apiClient.get("/competition-extras"),
                    apiClient.get("/catalogs"),
                ]);
                setCompetitionExtra(extraRes.data?.data || {});
                const allItems = Array.isArray(catalogRes.data) ? catalogRes.data : [];
                const grouped = {};
                CATALOG_TYPES.forEach((t) => {
                    grouped[t.key] = allItems.filter((item) => item.catalog_type === t.key);
                });
                setCatalogsByType(grouped);
            } catch (error) {
                console.error("Catalog settings load error:", error);
                setCatalogsByType({});
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    return (
        <>
            <Loader show={isLoading} />

            {!isLoading && (
                <>
                    <NavigationRoute />
                    <HeaderRoute title="Competitions Global Settings" />
                    <div className="content">
                        <section>
                            <div className="container" style={{ maxWidth: '1820px' }}>
                                <div className="dashboard-card">
                                    <div className="profile-card">
                                        <div className="profile-left">
                                            <div className="profile-info">
                                                <small className="greeting">Planned and Regular Club Competition</small>
                                                <h2 className="name">2024 - 2025 Season</h2>
                                                <small className="role">Any values selected here would become default for new competition  entry</small>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-section">
                                        <div className="stat-card">
                                            <small className="ca-details">Competitions</small>
                                            <h3 className="number">{competitionExtra?.current_month_competition_count ?? 0}</h3>
                                        </div>
                                        <div className="event-cards">
                                            {competitionExtra?.upcoming_competition?.remaining_days !== undefined &&
                                                competitionExtra?.upcoming_competition?.remaining_days !== null ? (
                                                <>
                                                    <small className="ca-details">Next Competition</small>
                                                    <div className="row">
                                                        <div className="col-md-5">
                                                            <h3 className="number">{String(competitionExtra.upcoming_competition.remaining_days).padStart(2, '0')}</h3>
                                                        </div>
                                                        <div className="days col-md-7">
                                                            <span>days to go</span>
                                                        </div>
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="d-flex flex-column justify-content-center align-items-center">
                                                    <h3 className="days">No upcoming Competition</h3>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        
                        <section>
                            <div className="container" style={{ maxWidth: '1820px' }}>
                                <div className="d-flex justify-content-between align-items-center" style={{ margin: "24px 0" }}>
                                    <h2 className="name" style={{ margin: 0 }}>{activeType ? activeType.label : "Competitions Global Settings"}</h2>
                                    <button type="button" className="btn" id="e-view" onClick={() => navigate(activeType ? "/competitions/catalog" : "/competitions")}>
                                        Back
                                    </button>
                                </div>

                                {!activeType && (
                                    <div style={{ background: "#fff", borderRadius: '12px', boxShadow: "0 0 10px rgba(0,0,0,0.08)", padding: '26px', marginBottom: '22px' }}>
                                        <div className="catalog-settings-row">
                                            <div>
                                                <div className="catalog-settings-label">Default Values</div>
                                                <div className="catalog-settings-sub">Set default values for fields</div>
                                            </div>
                                            <button type="button" className="catalog-settings-edit-btn" onClick={() => navigate('/club', { state: { openSection: 'defaults', defaultsStep: 0 } })}>
                                                Edit
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {isLoading ? (
                                    <p className="text-muted">Loading…</p>
                                ) : (
                                    typesToShow.map((t) => (
                                        <CatalogTypeEditor
                                            key={t.key}
                                            typeKey={t.key}
                                            label={t.label}
                                            items={catalogsByType[t.key] || []}
                                            onItemsChange={(items) => setCatalogsByType((prev) => ({ ...prev, [t.key]: items }))}
                                        />
                                    ))
                                )}
                            </div>
                        </section>
                        <footer className="site-footer">
                            <div className="footer-content">
                                <p className="memtext" id="fcopy">Copyright &copy; 2025 – rytonlocal </p>
                                <p className="memtext">Powered by <a href="https://cameraclub.website" target="_blank">cameraclub.website</a></p>
                            </div>
                        </footer>
                    </div>
                </>
            )}
        </>
    );
}

export default CompetitionCatalogSettings;
