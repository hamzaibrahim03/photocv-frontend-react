import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import { page, inputStyle, labelStyle, colors } from "../shell/mobileStyles";

const STEP_TITLES = ["General Settings", "Appearance & Branding", "Content Management", "Privacy Settings"];

const DEFAULTS = {
    general: { name: "", tagline: "", about: "", domain_type: "customdomain", domainName: "", privacy: "public", email: "", phone: "", address: "", fb: "", insta: "", flickr: "" },
    appearance: { theme: "Custom", headerText: "", footerText: "" },
    content: { allowComments: "enable", reminders: "all", galleryDisplay: "enable", exifDetails: "enable", allowDownload: "enable", defaultVisibility: "public" },
    privacy: { gdprText: "", cookiesText: "", dataCollectionText: "", allowReporting: false, moderationText: "" },
};

function RadioRow({ options, value, onChange }) {
    return (
        <div style={{ display: "flex", gap: "10px" }}>
            {options.map((opt) => (
                <button key={opt.value} type="button" onClick={() => onChange(opt.value)} style={{ flex: 1, background: value === opt.value ? "#fde8ec" : "#fff", border: `1px solid ${value === opt.value ? colors.accent : colors.border}`, color: value === opt.value ? colors.accent : colors.text, borderRadius: "8px", padding: "10px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: value === opt.value ? colors.accent : "#ddd", display: "inline-block", marginRight: "6px" }} />{opt.label}
                </button>
            ))}
        </div>
    );
}

function SettingsWizard() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [settings, setSettings] = useState(DEFAULTS);
    const update = (section, key, value) => setSettings((prev) => ({ ...prev, [section]: { ...prev[section], [key]: value } }));

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/member-admin/website-settings");
                const saved = response.data?.data?.settings || {};
                setSettings((prev) => ({
                    general: { ...prev.general, ...(saved.general || {}) },
                    appearance: { ...prev.appearance, ...(saved.appearance || {}) },
                    content: { ...prev.content, ...(saved.content || {}) },
                    privacy: { ...prev.privacy, ...(saved.privacy || {}) },
                }));
            } catch (error) {
                console.error("Settings load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await apiClient.put("/member-admin/website-settings", { settings });
            navigate(-1);
        } catch (error) {
            console.error("Settings save error:", error);
            alert(error.response?.data?.message || "Unable to save settings.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <Loader show={true} />;
    const g = settings.general, a = settings.appearance, c = settings.content, p = settings.privacy;

    return (
        <div style={page}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "18px 20px" }}>
                <button type="button" onClick={() => (step === 0 ? navigate(-1) : setStep((s) => s - 1))} style={{ background: "none", border: "none", fontSize: "20px", color: colors.text }}><i className="fa-solid fa-arrow-left"></i></button>
                <h2 style={{ fontSize: "19px", fontWeight: 500, color: colors.text, margin: 0 }}>Settings</h2>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", padding: "0 20px", marginBottom: "18px" }}>
                {STEP_TITLES.map((label, i) => (
                    <div key={label} style={{ textAlign: "center", flex: 1 }}>
                        <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: step >= i ? colors.accent : "#e4ddd6", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 4px", fontSize: "12px" }}>{i + 1}</div>
                        <small style={{ color: step === i ? colors.accent : "#999", fontSize: "8px" }}>{label}</small>
                    </div>
                ))}
            </div>

            <div style={{ padding: "0 20px" }}>
                <h4 style={{ color: colors.accent }}>{STEP_TITLES[step]}</h4>

                {step === 0 && (
                    <>
                        <label style={{ ...labelStyle, marginTop: 0 }}>Name</label>
                        <input type="text" placeholder="Text here..." value={g.name} onChange={(e) => update("general", "name", e.target.value)} style={inputStyle} />
                        <label style={labelStyle}>Tagline</label>
                        <input type="text" placeholder="Text here..." value={g.tagline} onChange={(e) => update("general", "tagline", e.target.value)} style={inputStyle} />
                        <label style={labelStyle}>About</label>
                        <textarea rows={3} placeholder="Text here..." value={g.about} onChange={(e) => update("general", "about", e.target.value)} style={inputStyle} />
                        <label style={labelStyle}>Domain Type</label>
                        <RadioRow value={g.domain_type} onChange={(v) => update("general", "domain_type", v)} options={[{ value: "customdomain", label: "Custom Domain" }, { value: "subdomain", label: "Subdomain" }]} />
                        <label style={labelStyle}>Domain Name</label>
                        <input type="text" placeholder="Text here..." value={g.domainName} onChange={(e) => update("general", "domainName", e.target.value)} style={inputStyle} />
                        <label style={labelStyle}>Website Privacy</label>
                        <RadioRow value={g.privacy} onChange={(v) => update("general", "privacy", v)} options={[{ value: "public", label: "Public" }, { value: "private", label: "Private" }]} />
                        <h5 style={{ color: colors.text, marginTop: "20px" }}>Contact Details</h5>
                        <label style={labelStyle}>Email</label>
                        <input type="email" placeholder="Text here..." value={g.email} onChange={(e) => update("general", "email", e.target.value)} style={inputStyle} />
                        <label style={labelStyle}>Phone</label>
                        <input type="text" placeholder="Text here..." value={g.phone} onChange={(e) => update("general", "phone", e.target.value)} style={inputStyle} />
                        <h5 style={{ color: colors.text, marginTop: "20px" }}>Social Media Links</h5>
                        {[["fb", "Facebook link...."], ["insta", "Instagram link...."], ["flickr", "Flickr link...."]].map(([key, placeholder]) => (
                            <label key={key} style={{ display: "flex", alignItems: "center", gap: "8px", margin: "10px 0" }}>
                                <input type="checkbox" checked={!!g[key]} readOnly />
                                <input type="text" placeholder={placeholder} value={g[key]} onChange={(e) => update("general", key, e.target.value)} style={{ ...inputStyle, flex: 1 }} />
                            </label>
                        ))}
                    </>
                )}

                {step === 1 && (
                    <>
                        <label style={{ ...labelStyle, marginTop: 0 }}>Themes &amp; Colors</label>
                        {["Default", "Greenish", "Blueish", "Greys", "Custom"].map((t) => (
                            <label key={t} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 0" }}>
                                <input type="radio" checked={a.theme === t} onChange={() => update("appearance", "theme", t)} /> {t}
                            </label>
                        ))}
                        <label style={labelStyle}>Header Customization - Title</label>
                        <input type="text" placeholder="Text here..." value={a.headerText} onChange={(e) => update("appearance", "headerText", e.target.value)} style={inputStyle} />
                        <label style={labelStyle}>Footer Customization - Title</label>
                        <input type="text" placeholder="Text here..." value={a.footerText} onChange={(e) => update("appearance", "footerText", e.target.value)} style={inputStyle} />
                    </>
                )}

                {step === 2 && (
                    <>
                        <label style={{ ...labelStyle, marginTop: 0 }}>Allow Comments</label>
                        <RadioRow value={c.allowComments} onChange={(v) => update("content", "allowComments", v)} options={[{ value: "enable", label: "Enable" }, { value: "disable", label: "Disable" }]} />
                        <label style={labelStyle}>Reminders</label>
                        <RadioRow value={c.reminders} onChange={(v) => update("content", "reminders", v)} options={[{ value: "all", label: "All" }, { value: "some", label: "Some" }, { value: "none", label: "None" }]} />
                        <label style={labelStyle}>Gallery Display &amp; Sorting</label>
                        <RadioRow value={c.galleryDisplay} onChange={(v) => update("content", "galleryDisplay", v)} options={[{ value: "enable", label: "Enable" }, { value: "disable", label: "Disable" }]} />
                        <label style={labelStyle}>EXIF Details</label>
                        <RadioRow value={c.exifDetails} onChange={(v) => update("content", "exifDetails", v)} options={[{ value: "enable", label: "Enable" }, { value: "disable", label: "Disable" }]} />
                        <label style={labelStyle}>Allow Photo Download</label>
                        <RadioRow value={c.allowDownload} onChange={(v) => update("content", "allowDownload", v)} options={[{ value: "enable", label: "Enable" }, { value: "disable", label: "Disable" }]} />
                        <label style={labelStyle}>Default Visibility Upload</label>
                        <RadioRow value={c.defaultVisibility} onChange={(v) => update("content", "defaultVisibility", v)} options={[{ value: "public", label: "Public" }, { value: "private", label: "Private" }]} />
                        <div style={{ marginTop: "10px" }}><RadioRow value={c.defaultVisibility} onChange={(v) => update("content", "defaultVisibility", v)} options={[{ value: "members_only", label: "Members Only" }, { value: "club_only", label: "My Club(s) Only" }]} /></div>
                    </>
                )}

                {step === 3 && (
                    <>
                        <label style={{ ...labelStyle, marginTop: 0 }}>GDPR &amp; Privacy Management</label>
                        <textarea rows={3} value={p.gdprText} onChange={(e) => update("privacy", "gdprText", e.target.value)} style={inputStyle} />
                        <h5 style={{ color: colors.text, marginTop: "20px" }}>User Consent Settings</h5>
                        <label style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "10px" }}><input type="radio" checked readOnly /> Cookies</label>
                        <textarea rows={2} value={p.cookiesText} onChange={(e) => update("privacy", "cookiesText", e.target.value)} style={inputStyle} />
                        <label style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "10px" }}><input type="radio" checked readOnly /> Data Collection Preferences</label>
                        <textarea rows={2} value={p.dataCollectionText} onChange={(e) => update("privacy", "dataCollectionText", e.target.value)} style={inputStyle} />
                        <h5 style={{ color: colors.text, marginTop: "20px" }}>Content Moderation &amp; Reporting</h5>
                        <label style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "10px" }}><input type="radio" checked={p.allowReporting} onChange={() => update("privacy", "allowReporting", !p.allowReporting)} /> Allow reporting</label>
                        <textarea rows={2} value={p.moderationText} onChange={(e) => update("privacy", "moderationText", e.target.value)} style={inputStyle} />
                    </>
                )}

                <div style={{ display: "flex", gap: "10px", margin: "26px 0" }}>
                    <button type="button" onClick={() => navigate(-1)} style={{ flex: 1, background: colors.tan, color: "#fff", border: "none", borderRadius: "10px", padding: "12px" }}>Cancel</button>
                    {step < 3 ? (
                        <button type="button" onClick={() => setStep((s) => s + 1)} style={{ flex: 1, background: colors.dark, color: "#fff", border: "none", borderRadius: "10px", padding: "12px" }}>Save</button>
                    ) : (
                        <button type="button" disabled={isSaving} onClick={handleSave} style={{ flex: 1, background: colors.dark, color: "#fff", border: "none", borderRadius: "10px", padding: "12px" }}>{isSaving ? "Saving..." : "Save"}</button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SettingsWizard;
