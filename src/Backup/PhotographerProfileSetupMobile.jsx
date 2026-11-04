import { useState } from "react";
import { useNavigate } from "react-router";

function PhotographerProfileSetupMobile() {
    const navigate = useNavigate();
    const [domainName, setDomainName] = useState("");
    const [name, setName] = useState("");
    const [title, setTitle] = useState("");
    const [headerPreview, setHeaderPreview] = useState("");
    const [headerFile, setHeaderFile] = useState(null);
    const [theme, setTheme] = useState("default");

    const handleHeaderUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setHeaderPreview(URL.createObjectURL(file));
            setHeaderFile(file);
        }
    };

    const handlePreview = () => {
        console.log({ domainName, name, title, headerFile, theme });
        navigate(-1);
    };

    return (
        <div style={{ maxWidth: "430px", margin: "0 auto", minHeight: "100vh", padding: "24px", background: "#fff" }}>
            <button type="button" onClick={() => navigate(-1)} style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: "10px", fontSize: "20px", fontWeight: 700, color: "#2b2b2b", padding: 0, marginBottom: "30px" }}>
                <i className="fa-solid fa-arrow-left"></i> Profile Setup
            </button>

            <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontSize: "14px" }}>Domain Name</label>
                <input type="text" placeholder="e.g. joe.photo.cv" value={domainName} onChange={(e) => setDomainName(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: "6px", border: "1px solid #c9b8a8" }} />
            </div>

            <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontSize: "14px" }}>Name</label>
                <input type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: "6px", border: "1px solid #c9b8a8" }} />
            </div>

            <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontSize: "14px" }}>Title</label>
                <input type="text" placeholder="Enter title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: "6px", border: "1px solid #c9b8a8" }} />
            </div>

            <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontSize: "14px" }}>Header Image</label>
                <label style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "1px dashed #c9b8a8", borderRadius: "8px", padding: "30px", cursor: "pointer", textAlign: "center" }}>
                    {headerPreview ? (
                        <img src={headerPreview} alt="" style={{ width: "100%", borderRadius: "6px" }} />
                    ) : (
                        <>
                            <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: "24px", color: "#cc445e" }}></i>
                            <span style={{ color: "#99816b", marginTop: "8px" }}>Upload image</span>
                            <small style={{ color: "#aaa" }}>Supports *.png, *.jpg, *.jpeg</small>
                        </>
                    )}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleHeaderUpload} />
                </label>
            </div>

            <div style={{ marginBottom: "30px" }}>
                <label style={{ display: "block", marginBottom: "10px", fontSize: "14px" }}>Select theme</label>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                    <div style={{ display: "flex", gap: "0" }}>
                        <span style={{ width: "30px", height: "30px", background: "#4c4036" }} />
                        <span style={{ width: "30px", height: "30px", background: "#99816b" }} />
                        <span style={{ width: "30px", height: "30px", background: "#cc445e" }} />
                    </div>
                    <button type="button" onClick={() => setTheme("default")} style={{ width: "44px", height: "24px", borderRadius: "12px", border: "none", background: theme === "default" ? "#cc445e" : "#ddd", position: "relative", cursor: "pointer" }}>
                        <span style={{ position: "absolute", top: "2px", left: theme === "default" ? "22px" : "2px", width: "20px", height: "20px", borderRadius: "50%", background: "#fff", transition: "left 0.15s" }} />
                    </button>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#2b2b2b" }}>Custom</span>
                    <button type="button" onClick={() => setTheme("custom")} style={{ width: "44px", height: "24px", borderRadius: "12px", border: "none", background: theme === "custom" ? "#cc445e" : "#ddd", position: "relative", cursor: "pointer" }}>
                        <span style={{ position: "absolute", top: "2px", left: theme === "custom" ? "22px" : "2px", width: "20px", height: "20px", borderRadius: "50%", background: "#fff", transition: "left 0.15s" }} />
                    </button>
                </div>
            </div>

            <button type="button" onClick={handlePreview} style={{ width: "100%", background: "#cc445e", color: "#fff", border: "none", borderRadius: "8px", padding: "14px", fontWeight: 600, cursor: "pointer" }}>
                Preview Theme
            </button>
        </div>
    );
}

export default PhotographerProfileSetupMobile;
