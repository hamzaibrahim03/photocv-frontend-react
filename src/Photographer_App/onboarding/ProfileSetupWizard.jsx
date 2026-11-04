import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import { colors } from "../shell/mobileStyles";

function ProfileSetupWizard() {
    const navigate = useNavigate();
    const [promptOpen, setPromptOpen] = useState(true);
    const [step, setStep] = useState(0);
    const [form, setForm] = useState({
        about: "", privacy: "public", headerText: "", footerText: "",
        interests: ["Photography", "Digital Art", "Nature", "Animals", "Photography"],
        brands: ["Nikon", "Sony", "Nikon", "Nikon", "Sony"],
        activeInterest: 1, activeBrand: 1,
        email: "", phone: "", address: "", fb: true, insta: false, flickr: false,
        fbLink: "", instaLink: "", flickrLink: "",
    });
    const [isSaving, setIsSaving] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleFinish = async () => {
        setIsSaving(true);
        try {
            await apiClient.put("/member-admin/website-settings", {
                settings: {
                    general: { about: form.about, privacy: form.privacy, email: form.email, phone: form.phone, address: form.address, fb: form.fbLink, insta: form.instaLink, flickr: form.flickrLink },
                    appearance: { headerText: form.headerText, footerText: form.footerText },
                },
            });
            setStep(3);
        } catch (error) {
            console.error("Profile setup save error:", error);
            alert(error.response?.data?.message || "Unable to save profile.");
        } finally {
            setIsSaving(false);
        }
    };

    if (promptOpen) {
        return (
            <div style={{ maxWidth: "430px", margin: "0 auto", minHeight: "100vh", background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ background: "#fff", borderRadius: "16px", padding: "30px 24px", margin: "0 20px", textAlign: "center", position: "relative", width: "100%" }}>
                    <button type="button" onClick={() => navigate(-1)} style={{ position: "absolute", top: "14px", right: "14px", background: "#f2ece6", border: "none", borderRadius: "50%", width: "28px", height: "28px" }}><i className="fa-solid fa-xmark"></i></button>
                    <p style={{ color: colors.text, fontWeight: 500 }}>Complete your profile to showcase your best work!</p>
                    <button type="button" onClick={() => setPromptOpen(false)} style={{ background: colors.tan, color: "#fff", border: "none", borderRadius: "10px", padding: "12px 26px", marginTop: "10px" }}>Continue Setup</button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: "430px", margin: "0 auto", minHeight: "100vh", background: "#fff" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px" }}>
                <button type="button" onClick={() => navigate(-1)} style={{ background: "none", border: "none", fontSize: "18px" }}><i className="fa-solid fa-bars"></i></button>
                <strong>Profile Setup</strong>
                <div style={{ display: "flex", gap: "14px" }}>
                    <i className="fa-regular fa-bell" style={{ position: "relative" }}><span style={{ position: "absolute", top: 0, right: "-2px", width: "6px", height: "6px", borderRadius: "50%", background: colors.accent }} /></i>
                    <i className="fa-regular fa-circle-user"></i>
                </div>
            </div>
            <div style={{ height: "4px", background: colors.border, position: "relative" }}>
                <div style={{ position: "absolute", top: 0, left: 0, height: "4px", width: `${((step + 1) / 4) * 100}%`, background: colors.accent }} />
            </div>

            {step < 3 && (
                <div style={{ padding: "20px" }}>
                    {step === 0 && (
                        <>
                            <h3 style={{ color: colors.text }}>Profile Setting</h3>
                            <label style={{ display: "block", fontSize: "13px", marginTop: "10px" }}>About</label>
                            <textarea rows={4} placeholder="Text..." value={form.about} onChange={(e) => update("about", e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                            <label style={{ display: "block", fontSize: "13px", marginTop: "14px" }}>Profile Privacy</label>
                            {["public", "private"].map((v) => (
                                <label key={v} style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px", textTransform: "capitalize" }}>
                                    <input type="radio" checked={form.privacy === v} onChange={() => update("privacy", v)} /> {v}
                                </label>
                            ))}
                            <h3 style={{ color: colors.text, marginTop: "20px" }}>Appearance</h3>
                            <label style={{ display: "block", fontSize: "13px" }}>Header Customization</label>
                            <textarea rows={2} placeholder="Text..." value={form.headerText} onChange={(e) => update("headerText", e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                            <label style={{ display: "block", fontSize: "13px", marginTop: "10px" }}>Footer Customization</label>
                            <textarea rows={2} placeholder="Text..." value={form.footerText} onChange={(e) => update("footerText", e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                        </>
                    )}
                    {step === 1 && (
                        <>
                            <h3 style={{ color: colors.text }}>Interest</h3>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                                {form.interests.map((v, i) => (
                                    <span key={i} onClick={() => update("activeInterest", i)} style={{ background: form.activeInterest === i ? colors.accent : "#fff", color: form.activeInterest === i ? "#fff" : colors.accent, border: `1px solid ${colors.accent}`, borderRadius: "16px", padding: "8px 16px", fontSize: "13px", cursor: "pointer" }}>{v}</span>
                                ))}
                                <span style={{ color: colors.accent, fontSize: "13px", padding: "8px 0" }}><i className="fa-solid fa-plus"></i> Add Interest</span>
                            </div>
                            <h3 style={{ color: colors.text, marginTop: "20px" }}>Brands</h3>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                                {form.brands.map((v, i) => (
                                    <span key={i} onClick={() => update("activeBrand", i)} style={{ background: form.activeBrand === i ? colors.accent : "#fff", color: form.activeBrand === i ? "#fff" : colors.accent, border: `1px solid ${colors.accent}`, borderRadius: "16px", padding: "8px 16px", fontSize: "13px", cursor: "pointer" }}>{v}</span>
                                ))}
                                <span style={{ color: colors.accent, fontSize: "13px", padding: "8px 0" }}><i className="fa-solid fa-plus"></i> Add Brands</span>
                            </div>
                        </>
                    )}
                    {step === 2 && (
                        <>
                            <h3 style={{ color: colors.text }}>My Contact</h3>
                            <label style={{ display: "block", fontSize: "13px", marginTop: "10px" }}>Email</label>
                            <input type="email" placeholder="Enter name" value={form.email} onChange={(e) => update("email", e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                            <label style={{ display: "block", fontSize: "13px", marginTop: "10px" }}>Phone</label>
                            <input type="text" placeholder="Enter mobile number" value={form.phone} onChange={(e) => update("phone", e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                            <label style={{ display: "block", fontSize: "13px", marginTop: "10px" }}>Address</label>
                            <input type="text" placeholder="Enter address" value={form.address} onChange={(e) => update("address", e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                            <button type="button" style={{ background: colors.tan, color: "#fff", border: "none", borderRadius: "8px", padding: "10px 20px", marginTop: "14px" }}>Add</button>

                            <h3 style={{ color: colors.text, marginTop: "20px" }}>Social Media</h3>
                            {[["fb", "fbLink", "Facebook link"], ["insta", "instaLink", "Instagram link"], ["flickr", "flickrLink", "Flickr link"]].map(([checkKey, linkKey, placeholder]) => (
                                <label key={checkKey} style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "10px" }}>
                                    <input type="checkbox" checked={form[checkKey]} onChange={(e) => update(checkKey, e.target.checked)} />
                                    <input type="text" placeholder={placeholder} value={form[linkKey]} onChange={(e) => update(linkKey, e.target.value)} style={{ flex: 1, padding: "10px", borderRadius: "8px", border: `1px solid ${colors.border}` }} />
                                </label>
                            ))}
                            <button type="button" style={{ background: colors.tan, color: "#fff", border: "none", borderRadius: "8px", padding: "10px 20px", marginTop: "14px" }}>Add</button>
                        </>
                    )}

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "30px" }}>
                        <button type="button" onClick={() => (step === 0 ? navigate(-1) : setStep((s) => s - 1))} style={{ background: "none", border: "none", color: colors.text, fontSize: "18px" }}><i className="fa-solid fa-arrow-left"></i></button>
                        <button type="button" onClick={() => setStep(3)} style={{ background: "none", border: "none", color: "#999" }}>Skip</button>
                        <button type="button" disabled={isSaving} onClick={() => (step < 2 ? setStep((s) => s + 1) : handleFinish())} style={{ background: colors.tan, color: "#fff", border: "none", borderRadius: "10px", padding: "10px 20px" }}>{isSaving ? "..." : "Continue"}</button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div style={{ textAlign: "center", padding: "80px 30px" }}>
                    <h2 style={{ color: colors.text }}>You're all Setup!</h2>
                    <p style={{ color: "#999" }}>Your profile is ready to go.<br />See we told you it was quick!</p>
                    <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "20px" }}>
                        <button type="button" onClick={() => navigate("/photographer-app/settings/profile")} style={{ background: "#fff", border: `1px solid ${colors.border}`, color: colors.text, borderRadius: "10px", padding: "12px 20px" }}>My Profile</button>
                        <button type="button" onClick={() => navigate("/photographer-app")} style={{ background: colors.tan, color: "#fff", border: "none", borderRadius: "10px", padding: "12px 20px" }}>Back to Home</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProfileSetupWizard;
