import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../api/axios";
import NavigationRoute from "../Club_Admin/NavigationRoute";
import Loader from "../extra/LoaderAll";

const initialForm = {
    club_name: "",
    club_tagline: "",
    about: "",
    contact_details: "",
    domain_type: "custom",
    domain_name: "",
    timezone: "",
    club_privacy: "public",
    theme: "custom",
    dark_color: "#2b1e19",
    headings_color: "#99816b",
    highlights_color: "#cc445e",
    light_color: "#f5f0eb",
    background_color: "#ffffff",
    header_text: "",
    footer_text: "",
    registration_access: "open",
    directory_visibility: "visible",
    comments_enabled: true,
    likes_enabled: true,
    sections: ["news"],
    homepage_blocks: "all",
    reminders: "all",
    fb_link: "",
    insta_link: "",
    flickr_link: "",
    gdpr_text: "",
    cookies_consent: false,
    data_collection_text: "",
    allow_reporting: false,
    moderation_text: "",
};

function ClubSettingsStyle() {
    const navigate = useNavigate();
    const [form, setForm] = useState(initialForm);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [totalMembers, setTotalMembers] = useState(0);
    const [nextEventDays, setNextEventDays] = useState(null);

    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const toggleSection = (key) => {
        setForm((prev) => ({
            ...prev,
            sections: prev.sections.includes(key) ? prev.sections.filter((s) => s !== key) : [...prev.sections, key],
        }));
    };

    useEffect(() => {
        async function load() {
            try {
                const [generalRes, dashboardRes] = await Promise.all([
                    apiClient.get("/club-settings-general"),
                    apiClient.get("/club/dashboard"),
                ]);
                const general = generalRes.data?.data || generalRes.data || {};
                setForm((prev) => ({ ...prev, ...general }));
                const dashboard = dashboardRes.data?.data || {};
                setTotalMembers(dashboard.total_members ?? 0);
                setNextEventDays(dashboard.upcoming_event_days_count?.remaining_days ?? null);
            } catch (error) {
                console.error("Club settings load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await apiClient.post("/club-settings-general", form);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        } catch (error) {
            console.error("Club settings save error:", error);
            alert(error.response?.data?.message || "Unable to save club settings.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <Loader show={true} />;

    const field = (label, key, type = "text") => (
        <div>
            <label style={{ fontSize: "13px", color: "#666" }}>{label}</label>
            <input type={type} value={form[key] || ""} onChange={(e) => update(key, e.target.value)} placeholder="Text here..." style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #c9b8a8", marginTop: "4px" }} />
        </div>
    );

    const radioGroup = (label, key, options) => (
        <div>
            <label style={{ fontSize: "13px", color: "#666", display: "block", marginBottom: "6px" }}>{label}</label>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                {options.map((opt) => (
                    <label key={opt.value} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#4c4036" }}>
                        <input type="radio" checked={form[key] === opt.value} onChange={() => update(key, opt.value)} />
                        {opt.label}
                    </label>
                ))}
            </div>
        </div>
    );

    return (
        <>
            <NavigationRoute />
            <div className="content">
                <section>
                    <div className="container" style={{ maxWidth: "1400px" }}>
                        <div className="dashboard-card">
                            <div className="profile-card">
                                <div className="profile-left">
                                    <div className="profile-info">
                                        <small className="greeting">Viewing Core Club Settings</small>
                                        <h2 className="name">Club Settings</h2>
                                        <small className="role" style={{ color: "#cc445e" }}>All changes are applied instantly</small>
                                    </div>
                                </div>
                            </div>
                            <div className="card-section">
                                <div className="stat-card">
                                    <small className="ca-details">Members</small>
                                    <h3 className="number">{totalMembers}</h3>
                                </div>
                                <div className="event-cards">
                                    <small className="ca-details">Next Event</small>
                                    <div className="row">
                                        <div className="col-md-5"><h3 className="number">{nextEventDays !== null ? String(nextEventDays).padStart(2, "0") : "--"}</h3></div>
                                        <div className="days col-md-7"><span>days to go</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="container" style={{ maxWidth: "1400px" }}>
                        <div style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 0 10px rgba(0,0,0,0.06)", padding: "30px", marginTop: "20px" }}>
                            <h5 style={{ color: "#4c4036", marginBottom: "18px" }}>General Settings</h5>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                                {field("Club Name", "club_name")}
                                {field("Club Tagline", "club_tagline")}
                                {field("About", "about")}
                                {field("Contact Details", "contact_details")}
                                {radioGroup("Domain Type", "domain_type", [{ value: "custom", label: "Custom Domain" }, { value: "subdomain", label: "Subdomain" }])}
                                {field("Domain Name", "domain_name")}
                                <div>
                                    <label style={{ fontSize: "13px", color: "#666" }}>Time Zone &amp; Date</label>
                                    <select value={form.timezone} onChange={(e) => update("timezone", e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #c9b8a8", marginTop: "4px" }}>
                                        <option value="">- Select -</option>
                                        <option value="Europe/London">Europe/London</option>
                                        <option value="UTC">UTC</option>
                                    </select>
                                </div>
                                {radioGroup("Club Privacy", "club_privacy", [{ value: "public", label: "Public" }, { value: "members_only", label: "Members Only" }])}
                            </div>

                            <h5 style={{ color: "#4c4036", margin: "28px 0 18px" }}>Appearance &amp; Branding</h5>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                                <div>
                                    <label style={{ fontSize: "13px", color: "#666", display: "block", marginBottom: "6px" }}>Theme &amp; Colours</label>
                                    <div style={{ border: "1px solid #e5ded7", borderRadius: "8px", padding: "14px" }}>
                                        {["default", "custom"].map((t) => (
                                            <label key={t} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", marginBottom: "8px", textTransform: "capitalize" }}>
                                                <input type="radio" checked={form.theme === t} onChange={() => update("theme", t)} />
                                                {t}
                                            </label>
                                        ))}
                                    </div>
                                    <label style={{ fontSize: "13px", color: "#666", display: "block", margin: "12px 0 6px" }}>Choose Specific colours</label>
                                    <div style={{ display: "flex", gap: "8px" }}>
                                        {[["Dark", "dark_color"], ["Headings", "headings_color"], ["Highlights", "highlights_color"], ["Light", "light_color"], ["Background", "background_color"]].map(([label, key]) => (
                                            <label key={key} title={label} style={{ width: "44px", height: "32px", borderRadius: "6px", background: form[key], border: "1px solid #ccc", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                                                <input type="color" value={form[key]} onChange={(e) => update(key, e.target.value)} style={{ opacity: 0, width: 0, height: 0 }} />
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label style={{ fontSize: "13px", color: "#666" }}>Typography &amp; Fonts</label>
                                    <div style={{ border: "1px solid #e5ded7", borderRadius: "8px", padding: "14px", marginTop: "6px" }}>
                                        <strong style={{ letterSpacing: "1px" }}>MONTSERRAT / Charter</strong>
                                    </div>
                                </div>
                                {field("Header Customisation", "header_text")}
                                {field("Footer Customisation", "footer_text")}
                            </div>

                            <h5 style={{ color: "#4c4036", margin: "28px 0 18px" }}>Membership &amp; User Roles</h5>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                                {radioGroup("Registration & Access Control", "registration_access", [{ value: "open", label: "Open" }, { value: "invite", label: "Invite Only" }, { value: "manual", label: "Manual Approval" }])}
                                {radioGroup("Members Directory Public Visibility", "directory_visibility", [{ value: "visible", label: "Visible" }, { value: "club_only", label: "Club Only" }])}
                                {radioGroup("Comments", "comments_enabled", [{ value: true, label: "Enable" }, { value: false, label: "Disable" }])}
                                {radioGroup("Likes", "likes_enabled", [{ value: true, label: "Enable" }, { value: false, label: "Disable" }])}
                            </div>

                            <h5 style={{ color: "#4c4036", margin: "28px 0 18px" }}>Content &amp; Page Management</h5>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                                <div>
                                    <label style={{ fontSize: "13px", color: "#666", display: "block", marginBottom: "6px" }}>Website Sections</label>
                                    <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                                        {["news", "events", "galleries", "competitions"].map((s) => (
                                            <label key={s} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", textTransform: "capitalize" }}>
                                                <input type="checkbox" checked={form.sections.includes(s)} onChange={() => toggleSection(s)} />
                                                {s === "news" ? "Enable/Disable News" : s}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                {radioGroup("Homepage Content Blocks", "homepage_blocks", [{ value: "all", label: "All" }, { value: "fewer", label: "Fewer" }, { value: "fewest", label: "Fewest" }])}
                                {radioGroup("Reminders", "reminders", [{ value: "all", label: "All" }, { value: "some", label: "Some" }, { value: "none", label: "None" }])}
                                <div>
                                    <label style={{ fontSize: "13px", color: "#666", display: "block", marginBottom: "6px" }}>Social Media Links</label>
                                    <div style={{ display: "grid", gap: "8px" }}>
                                        <input type="text" placeholder="Facebook Link" value={form.fb_link} onChange={(e) => update("fb_link", e.target.value)} style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #c9b8a8" }} />
                                        <input type="text" placeholder="Instagram Link" value={form.insta_link} onChange={(e) => update("insta_link", e.target.value)} style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #c9b8a8" }} />
                                        <input type="text" placeholder="Flickr Link" value={form.flickr_link} onChange={(e) => update("flickr_link", e.target.value)} style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #c9b8a8" }} />
                                    </div>
                                </div>
                            </div>

                            <h5 style={{ color: "#4c4036", margin: "28px 0 18px" }}>Security &amp; Compliance</h5>
                            <label style={{ fontSize: "13px", color: "#666" }}>GDPR &amp; Privacy Policy Management</label>
                            <textarea value={form.gdpr_text} onChange={(e) => update("gdpr_text", e.target.value)} rows={3} style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #c9b8a8", marginTop: "4px" }} />

                            <h5 style={{ color: "#4c4036", margin: "24px 0 12px" }}>User Consent Settings</h5>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                                <div>
                                    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px" }}>
                                        <input type="checkbox" checked={form.cookies_consent} onChange={(e) => update("cookies_consent", e.target.checked)} />
                                        Cookies
                                    </label>
                                    <textarea value={form.cookies_text || ""} onChange={(e) => update("cookies_text", e.target.value)} rows={2} style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #c9b8a8", marginTop: "8px" }} />
                                </div>
                                <div>
                                    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px" }}>
                                        <input type="checkbox" checked={!!form.data_collection_text} readOnly />
                                        Data Collection Preferences
                                    </label>
                                    <textarea value={form.data_collection_text} onChange={(e) => update("data_collection_text", e.target.value)} rows={2} style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #c9b8a8", marginTop: "8px" }} />
                                </div>
                            </div>

                            <h5 style={{ color: "#4c4036", margin: "24px 0 12px" }}>Content Moderation &amp; Reporting</h5>
                            <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px" }}>
                                <input type="checkbox" checked={form.allow_reporting} onChange={(e) => update("allow_reporting", e.target.checked)} />
                                Allow reporting
                            </label>
                            <textarea value={form.moderation_text} onChange={(e) => update("moderation_text", e.target.value)} rows={2} style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #c9b8a8", marginTop: "8px" }} />

                            <div style={{ display: "flex", gap: "10px", marginTop: "30px" }}>
                                <button type="button" className="btn" id="e-view" onClick={() => navigate(-1)}>Back</button>
                                <button type="button" className="btn" id="edit" disabled={isSaving} onClick={handleSave}>{isSaving ? "Saving..." : saved ? "Saved!" : "Save"}</button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

export default ClubSettingsStyle;
