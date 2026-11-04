import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import photoLogo from "../../assets/images/photo.png";
import banner from "../../assets/images/dashboard/c1.jpg";

function SignupPhotoHero() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();
        if (!username || !email || !password) {
            setError("Please fill in all fields.");
            return;
        }
        if (!agreed) {
            setError("Please agree to the Terms & Conditions.");
            return;
        }
        setError("");
        setLoading(true);
        try {
            await apiClient.post("/sign-up", { username, email, password, role: "photographer" });
            navigate("/admin/login");
        } catch (err) {
            setError(err.response?.data?.message || "Signup failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ position: "relative", minHeight: "100vh", maxWidth: "430px", margin: "0 auto", overflow: "hidden" }}>
            <button type="button" onClick={() => navigate(-1)} style={{ position: "absolute", top: "20px", left: "20px", zIndex: 2, background: "none", border: "none", color: "#fff", fontSize: "20px" }}>
                <i className="fa-solid fa-arrow-left"></i>
            </button>
            <img src={banner} alt="" style={{ width: "100%", height: "340px", objectFit: "cover" }} />
            <div style={{ position: "absolute", top: "260px", left: 0, right: 0, bottom: 0, background: "linear-gradient(180deg, rgba(43,30,25,0.55) 0%, rgba(43,30,25,0.92) 30%, #2b1e19 60%)", borderRadius: "24px 24px 0 0", padding: "40px 24px 24px" }}>
                <div style={{ textAlign: "center", marginBottom: "20px" }}>
                    <img src={photoLogo} alt="photo.cv" style={{ height: "28px", filter: "brightness(0) invert(1)" }} />
                </div>
                <h2 style={{ color: "#fff", fontSize: "24px", fontWeight: 700, margin: "0 0 20px" }}>Signup</h2>

                <form onSubmit={handleSignup}>
                    <label style={{ color: "#ddd", fontSize: "13px" }}>Username</label>
                    <input type="text" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "none", marginTop: "6px", marginBottom: "16px" }} />

                    <label style={{ color: "#ddd", fontSize: "13px" }}>Email</label>
                    <input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "none", marginTop: "6px", marginBottom: "16px" }} />

                    <label style={{ color: "#ddd", fontSize: "13px" }}>Password</label>
                    <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "none", marginTop: "6px" }} />

                    <label style={{ display: "flex", alignItems: "flex-start", gap: "8px", margin: "14px 0", color: "#ddd", fontSize: "12px" }}>
                        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ marginTop: "2px" }} />
                        I've read and agrees to the <span style={{ color: "#cc445e" }}>Terms</span> &amp; <span style={{ color: "#cc445e" }}>Conditions</span>
                    </label>

                    {error && <div style={{ color: "#ff8080", fontSize: "13px", marginBottom: "10px" }}>{error}</div>}

                    <button type="submit" disabled={loading} style={{ width: "100%", background: "#cc445e", color: "#fff", border: "none", borderRadius: "8px", padding: "13px", fontWeight: 600, cursor: "pointer" }}>
                        {loading ? "Signing up..." : "Signup"}
                    </button>
                </form>

                <div style={{ textAlign: "center", color: "#ddd", fontSize: "13px", marginTop: "16px" }}>
                    Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate("/admin/login"); }} style={{ color: "#cc445e" }}>Login</a>
                </div>
                <div style={{ textAlign: "center", color: "#999", fontSize: "13px", margin: "14px 0" }}>or</div>
                <div style={{ display: "flex", justifyContent: "center", gap: "14px" }}>
                    {["google", "facebook-f", "apple"].map((icon) => (
                        <button key={icon} type="button" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#4c4036", border: "none", color: "#fff" }}>
                            <i className={`fa-brands fa-${icon}`}></i>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default SignupPhotoHero;
