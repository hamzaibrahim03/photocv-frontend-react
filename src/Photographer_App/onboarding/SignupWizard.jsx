import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import cover1 from "../../assets/images/dashboard/m1.jpg";
import { colors } from "../shell/mobileStyles";

const COVER_OPTIONS = [null, cover1, cover1, cover1];
const THEME_OPTIONS = [
    ["#8edbe0", "#1f9aa3", "#0c5a63", "#e8914a"],
    ["#f3ede6", "#c9b8a8", "#4c4036", "#cc445e"],
    ["#f3ede6", "#c9a86a", "#4c4036", "#d4a94a"],
    ["#d9c8ea", "#a78bd1", "#6c3fa8", "#3a1a5c"],
    ["#f6c9cf", "#ef8b93", "#e0434f", "#8a0f1a"],
    ["#eceae8", "#b3aeab", "#625d59", "#2a2724"],
];
const FONT_OPTIONS = [
    ["Sansation", "Inter"], ["PT Serif", "PT Sans"], ["PT Serif", "PT Sans"],
    ["Fahkwang", "Roboto"], ["PT Serif", "PT Sans"], ["Fahkwang", "Roboto"],
];

function SignupWizard() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [form, setForm] = useState({ domainName: "", name: "", tagLine: "", coverIndex: 1, themeIndex: 0, fontIndex: 0 });
    const [domainError, setDomainError] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [done, setDone] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleNext = () => {
        if (step === 1 && !form.domainName.trim()) {
            setDomainError("This subdomain is reserved. Try another one.");
            return;
        }
        setDomainError("");
        if (step < 3) setStep((s) => s + 1);
        else handleSubmit();
    };

    const handleSubmit = async () => {
        setIsSaving(true);
        try {
            const payload = new FormData();
            payload.append("domain_name", form.domainName);
            payload.append("first_name", form.name.split(" ")[0] || form.name);
            payload.append("last_name", form.name.split(" ").slice(1).join(" "));
            payload.append("tag_line", form.tagLine);
            payload.append("color_theme", JSON.stringify(THEME_OPTIONS[form.themeIndex]));
            payload.append("fonts", FONT_OPTIONS[form.fontIndex].join(","));
            payload.append("role", "photographer");
            await apiClient.post("/sign-up", payload, { headers: { "Content-Type": "multipart/form-data" } });
            setDone(true);
        } catch (error) {
            console.error("Signup wizard submit error:", error);
            alert(error.response?.data?.message || "Unable to complete signup.");
        } finally {
            setIsSaving(false);
        }
    };

    const heroBg = COVER_OPTIONS[form.coverIndex] || cover1;

    return (
        <div style={{ maxWidth: "430px", margin: "0 auto", minHeight: "100vh", background: "#fff" }}>
            <div style={{ position: "relative", height: "260px", background: `linear-gradient(0deg, #000 0%, rgba(0,0,0,0.3) 100%), url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", position: "absolute", top: "16px", right: "16px" }}>
                    {["fa-share-nodes", "fa-camera", "fa-circle-info"].map((icon) => (
                        <span key={icon} style={{ width: "28px", height: "28px", borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><i className={`fa-solid ${icon}`}></i></span>
                    ))}
                    <span style={{ background: "#e8914a", color: "#fff", fontSize: "9px", padding: "4px 6px", writingMode: "vertical-rl", borderRadius: "4px" }}>FOLLOW ME</span>
                </div>
                <div style={{ position: "absolute", bottom: "16px", left: "20px", color: "#fff" }}>
                    <h2 style={{ margin: 0 }}>{step >= 1 && form.name ? form.name : "Kamran"}<br />{step >= 1 && form.name ? "" : "Chohdry"}</h2>
                    <small>{step >= 1 && form.tagLine ? form.tagLine : "Aspiring Photographer"}</small>
                </div>
            </div>

            {done ? (
                <div style={{ position: "fixed", inset: 0, zIndex: 40, display: "flex", alignItems: "flex-end" }}>
                    <div style={{ position: "relative", background: "#fff", width: "100%", maxWidth: "430px", margin: "0 auto", borderRadius: "16px 16px 0 0", padding: "30px 24px", textAlign: "center" }}>
                        <h3 style={{ color: colors.text }}>Great Job!</h3>
                        <p style={{ color: "#999" }}>You've set up your profile nicely</p>
                        <p style={{ color: colors.text, fontSize: "14px" }}>Would you like to continue editing your profile or preview your website?</p>
                        <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                            <button type="button" onClick={() => navigate("/photographer-app")} style={{ flex: 1, background: "#fff", border: `1px solid ${colors.border}`, color: colors.text, borderRadius: "10px", padding: "12px" }}>Preview</button>
                            <button type="button" onClick={() => navigate("/photographer-app")} style={{ flex: 1, background: colors.tan, color: "#fff", border: "none", borderRadius: "10px", padding: "12px" }}>Continue</button>
                        </div>
                    </div>
                </div>
            ) : (
                <div style={{ padding: "20px" }}>
                    {step === 0 && (
                        <>
                            <strong style={{ color: colors.text }}>Choose a cover image</strong>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "14px" }}>
                                <label style={{ border: `1px solid ${colors.border}`, borderRadius: "10px", height: "90px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                                    <i className="fa-regular fa-image" style={{ color: colors.accent }}></i>
                                    <small style={{ color: colors.accent, marginTop: "6px" }}>Upload Image</small>
                                    <input type="file" accept="image/*" style={{ display: "none" }} />
                                </label>
                                {COVER_OPTIONS.slice(1).map((img, i) => (
                                    <div key={i} onClick={() => update("coverIndex", i + 1)} style={{ height: "90px", borderRadius: "10px", overflow: "hidden", border: form.coverIndex === i + 1 ? `2px solid ${colors.accent}` : "none", cursor: "pointer" }}>
                                        <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                    {step === 1 && (
                        <>
                            <strong style={{ color: colors.text }}>Choose a Name</strong>
                            <label style={{ display: "block", fontSize: "13px", marginTop: "14px" }}>Domain Name</label>
                            <input type="text" placeholder="e.g. joe.photo.cv" value={form.domainName} onChange={(e) => update("domainName", e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "8px", border: `1px solid ${domainError ? colors.accent : colors.border}` }} />
                            {domainError && <small style={{ color: colors.accent }}>{domainError}</small>}
                            <label style={{ display: "block", fontSize: "13px", marginTop: "14px" }}>Name</label>
                            <input type="text" placeholder="Enter name" value={form.name} onChange={(e) => update("name", e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                            <label style={{ display: "block", fontSize: "13px", marginTop: "14px" }}>Tag Line</label>
                            <input type="text" placeholder="Enter tag line" value={form.tagLine} onChange={(e) => update("tagLine", e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                        </>
                    )}
                    {step === 2 && (
                        <>
                            <strong style={{ color: colors.text }}>Choose a color theme</strong>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "14px" }}>
                                {THEME_OPTIONS.map((palette, i) => (
                                    <div key={i} onClick={() => update("themeIndex", i)} style={{ display: "flex", borderRadius: "8px", overflow: "hidden", height: "40px", border: form.themeIndex === i ? `2px solid ${colors.accent}` : `1px solid ${colors.border}`, cursor: "pointer" }}>
                                        {palette.map((c, ci) => <div key={ci} style={{ flex: 1, background: c }} />)}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                    {step === 3 && (
                        <>
                            <strong style={{ color: colors.text }}>Choose a font family</strong>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "14px" }}>
                                {FONT_OPTIONS.map(([heading, body], i) => (
                                    <div key={i} onClick={() => update("fontIndex", i)} style={{ border: form.fontIndex === i ? `2px solid ${colors.accent}` : `1px solid ${colors.border}`, borderRadius: "8px", padding: "14px", cursor: "pointer" }}>
                                        <strong style={{ color: colors.text }}>{heading}</strong>
                                        <div style={{ color: "#999", fontSize: "13px" }}>{body}</div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "30px" }}>
                        <button type="button" onClick={() => (step === 0 ? navigate(-1) : setStep((s) => s - 1))} style={{ background: "none", border: "none", color: colors.text, fontSize: "18px" }}><i className="fa-solid fa-arrow-left"></i></button>
                        <div style={{ flex: 1, height: "4px", background: colors.border, borderRadius: "2px", margin: "0 16px", position: "relative" }}>
                            <div style={{ position: "absolute", top: 0, left: 0, height: "4px", width: `${((step + 1) / 4) * 100}%`, background: colors.accent, borderRadius: "2px" }} />
                        </div>
                        <button type="button" onClick={() => setStep(3)} style={{ background: "none", border: "none", color: "#999", marginRight: "10px" }}>Skip</button>
                        <button type="button" disabled={isSaving} onClick={handleNext} style={{ background: colors.tan, color: "#fff", border: "none", borderRadius: "10px", padding: "10px 20px" }}>{isSaving ? "..." : "Continue"}</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default SignupWizard;
