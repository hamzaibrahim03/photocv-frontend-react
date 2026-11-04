import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, inputStyle, labelStyle, primaryBtn, card } from "../shell/mobileStyles";

const STEP_LABELS = ["Choose Camera", "Choose Lenses", "Choose Accessories", "Final Setup"];

function GearSelector() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [gears, setGears] = useState([]);
    const [step, setStep] = useState(1);
    const [wizSystem, setWizSystem] = useState("");
    const [selectedCamera, setSelectedCamera] = useState(null);
    const [selectedLenses, setSelectedLenses] = useState([]);
    const [selectedAccessories, setSelectedAccessories] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/gears", { params: { draw: 1, start: 0, length: -1 } });
                const list = response.data?.data?.data || response.data?.data || [];
                setGears(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Gear selector load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const cameras = useMemo(() => gears.filter((g) => g.category?.toLowerCase() === "camera" && (!wizSystem || g.system === wizSystem)), [gears, wizSystem]);
    const systems = useMemo(() => [...new Set(gears.filter((g) => g.category?.toLowerCase() === "camera").map((g) => g.system).filter(Boolean))], [gears]);
    const lenses = useMemo(() => gears.filter((g) => g.category?.toLowerCase() === "lens" && (!selectedCamera?.mount || g.mount === selectedCamera.mount)), [gears, selectedCamera]);
    const accessories = useMemo(() => gears.filter((g) => !["camera", "lens"].includes(g.category?.toLowerCase())), [gears]);

    const toggleLens = (lens) => setSelectedLenses((prev) => (prev.some((l) => l.id === lens.id) ? prev.filter((l) => l.id !== lens.id) : [...prev, lens]));
    const toggleAccessory = (acc) => setSelectedAccessories((prev) => (prev.some((a) => a.id === acc.id) ? prev.filter((a) => a.id !== acc.id) : [...prev, acc]));

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const gear_ids = [...(selectedCamera ? [selectedCamera.id] : []), ...selectedLenses.map((l) => l.id), ...selectedAccessories.map((a) => a.id)];
            await apiClient.post("/gear-libraries", { title, description, gear_ids });
            navigate(-1);
        } catch (error) {
            console.error("Save gear library error:", error);
            alert(error.response?.data?.message || "Unable to save setup.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title="Gear Selector" />
            <div style={{ padding: "0 20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "18px" }}>
                    {STEP_LABELS.map((label, i) => (
                        <div key={label} style={{ textAlign: "center", flex: 1 }}>
                            <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: step >= i + 1 ? colors.accent : "#e4ddd6", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 4px", fontSize: "12px" }}>{i + 1}</div>
                            <small style={{ color: step === i + 1 ? colors.accent : "#999", fontSize: "9px" }}>{label}</small>
                        </div>
                    ))}
                </div>

                {(selectedCamera || selectedLenses.length > 0 || selectedAccessories.length > 0) && (
                    <div style={card}>
                        <strong style={{ color: colors.text, fontSize: "13px" }}>Your picks</strong>
                        {selectedCamera && (
                            <div style={{ marginTop: "10px" }}>
                                <small style={{ color: "#999" }}>Camera</small>
                                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "4px" }}>
                                    <img src={selectedCamera.image || "/placeholder.jpg"} alt="" style={{ width: "40px", height: "40px", borderRadius: "6px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                    <div><div style={{ fontSize: "13px" }}>{selectedCamera.model_name || selectedCamera.name}</div><span style={{ background: "#fde8ec", color: colors.accent, borderRadius: "10px", padding: "2px 8px", fontSize: "10px" }}>{selectedCamera.resolution || ""}</span></div>
                                </div>
                            </div>
                        )}
                        {selectedLenses.map((lens) => (
                            <div key={lens.id} style={{ marginTop: "10px" }}>
                                <small style={{ color: "#999" }}>Lens</small>
                                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "4px" }}>
                                    <img src={lens.image || "/placeholder.jpg"} alt="" style={{ width: "40px", height: "40px", borderRadius: "6px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                    <div style={{ fontSize: "13px" }}>{lens.model_name || lens.name}</div>
                                </div>
                            </div>
                        ))}
                        {selectedAccessories.length > 0 && (
                            <div style={{ marginTop: "10px" }}>
                                <small style={{ color: "#999" }}>Accessories</small>
                                {selectedAccessories.map((acc) => (
                                    <div key={acc.id} style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px" }}>
                                        <img src={acc.image || "/placeholder.jpg"} alt="" style={{ width: "32px", height: "32px", borderRadius: "6px", objectFit: "cover" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                        <div style={{ fontSize: "13px" }}>{acc.model_name || acc.name}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {step === 1 && (
                    <>
                        <label style={labelStyle}>System</label>
                        <select value={wizSystem} onChange={(e) => setWizSystem(e.target.value)} style={inputStyle}>
                            <option value="">- Select -</option>
                            {systems.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginTop: "16px" }}>
                            {cameras.map((cam) => (
                                <div key={cam.id} onClick={() => setSelectedCamera(cam)} style={{ border: selectedCamera?.id === cam.id ? `2px solid ${colors.accent}` : `1px solid ${colors.border}`, borderRadius: "8px", padding: "8px", textAlign: "center", cursor: "pointer" }}>
                                    <img src={cam.image || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "70px", objectFit: "cover", borderRadius: "6px" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                    <small style={{ display: "block", marginTop: "6px", fontSize: "11px" }}>{cam.model_name || cam.name}</small>
                                </div>
                            ))}
                            {cameras.length === 0 && <p style={{ color: "#999", gridColumn: "1 / -1" }}>No cameras found. Add some from the Gear page first.</p>}
                        </div>
                    </>
                )}

                {step === 2 && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                        {lenses.length === 0 && <p style={{ color: "#999", gridColumn: "1 / -1" }}>No lenses available.</p>}
                        {lenses.map((lens) => {
                            const checked = selectedLenses.some((l) => l.id === lens.id);
                            return (
                                <div key={lens.id} onClick={() => toggleLens(lens)} style={{ position: "relative", border: checked ? `2px solid ${colors.accent}` : `1px solid ${colors.border}`, borderRadius: "8px", padding: "8px", textAlign: "center", cursor: "pointer" }}>
                                    {checked && <span style={{ position: "absolute", top: "4px", right: "4px", background: colors.accent, color: "#fff", width: "16px", height: "16px", borderRadius: "4px", fontSize: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}><i className="fa-solid fa-check"></i></span>}
                                    <img src={lens.image || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "70px", objectFit: "cover", borderRadius: "6px" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                    <small style={{ display: "block", marginTop: "6px", fontSize: "11px" }}>{lens.model_name || lens.name}</small>
                                </div>
                            );
                        })}
                    </div>
                )}

                {step === 3 && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                        {accessories.length === 0 && <p style={{ color: "#999", gridColumn: "1 / -1" }}>No accessories available.</p>}
                        {accessories.map((acc) => {
                            const checked = selectedAccessories.some((a) => a.id === acc.id);
                            return (
                                <div key={acc.id} onClick={() => toggleAccessory(acc)} style={{ position: "relative", border: checked ? `2px solid ${colors.accent}` : `1px solid ${colors.border}`, borderRadius: "8px", padding: "8px", textAlign: "center", cursor: "pointer" }}>
                                    {checked && <span style={{ position: "absolute", top: "4px", right: "4px", background: colors.accent, color: "#fff", width: "16px", height: "16px", borderRadius: "4px", fontSize: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}><i className="fa-solid fa-check"></i></span>}
                                    <img src={acc.image || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "70px", objectFit: "cover", borderRadius: "6px" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                                    <small style={{ display: "block", marginTop: "6px", fontSize: "11px" }}>{acc.model_name || acc.name}</small>
                                </div>
                            );
                        })}
                    </div>
                )}

                {step === 4 && (
                    <>
                        <label style={labelStyle}>Title</label>
                        <input type="text" placeholder="Text here..." value={title} onChange={(e) => setTitle(e.target.value)} style={inputStyle} />
                        <label style={labelStyle}>Description</label>
                        <textarea rows={4} placeholder="Text here..." value={description} onChange={(e) => setDescription(e.target.value)} style={inputStyle} />
                    </>
                )}

                <div style={{ display: "flex", gap: "10px", margin: "26px 0" }}>
                    {step > 1 && <button type="button" onClick={() => setStep((s) => s - 1)} style={{ flex: 1, background: "#fff", border: `1px solid ${colors.tan}`, color: colors.tan, borderRadius: "10px", padding: "12px" }}>Previous</button>}
                    {step < 4 ? (
                        <button type="button" onClick={() => setStep((s) => s + 1)} style={{ flex: 1, ...primaryBtn, background: colors.dark }}>Next</button>
                    ) : (
                        <button type="button" disabled={isSaving} onClick={handleSave} style={{ flex: 1, ...primaryBtn, background: colors.dark }}>{isSaving ? "Saving..." : "Save"}</button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default GearSelector;
