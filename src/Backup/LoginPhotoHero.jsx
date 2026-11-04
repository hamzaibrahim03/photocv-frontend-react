import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../api/axios";
import photoLogo from "../assets/images/photo.png";
import banner from "../assets/images/dashboard/c1.jpg";

function LoginPhotoHero() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            setError("Please enter both username and password.");
            return;
        }
        setError("");
        setLoading(true);
        try {
            const response = await apiClient.post("/login", { email: username, password });
            const { user, token } = response.data.data;
            const role = user.roles[0].name;
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));
            const roleRoutes = {
                club_admin: "/dashboard",
                member: "/about",
                judge: "/judge/dashboard",
                speaker: "/speaker/dashboard",
                secretary: "/secretary/dashboard",
                super_admin: "/super/dashboard",
            };
            navigate(roleRoutes[role] || "/");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed.");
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
                <h2 style={{ color: "#fff", fontSize: "24px", fontWeight: 700, margin: "0 0 20px" }}>Login</h2>

                <form onSubmit={handleLogin}>
                    <label style={{ color: "#ddd", fontSize: "13px" }}>Username</label>
                    <input type="text" placeholder="Enter name" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "none", marginTop: "6px", marginBottom: "16px" }} />

                    <label style={{ color: "#ddd", fontSize: "13px" }}>Password</label>
                    <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "none", marginTop: "6px" }} />

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "14px 0" }}>
                        <label style={{ color: "#ddd", fontSize: "13px", display: "flex", alignItems: "center", gap: "6px" }}>
                            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                            Remember me
                        </label>
                        <a href="/change-password" style={{ color: "#cc445e", fontSize: "13px" }}>Forgot Password</a>
                    </div>

                    {error && <div style={{ color: "#ff8080", fontSize: "13px", marginBottom: "10px" }}>{error}</div>}

                    <button type="submit" disabled={loading} style={{ width: "100%", background: "#cc445e", color: "#fff", border: "none", borderRadius: "8px", padding: "13px", fontWeight: 600, cursor: "pointer" }}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <div style={{ textAlign: "center", color: "#ddd", fontSize: "13px", marginTop: "16px" }}>
                    Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate("/admin/signup"); }} style={{ color: "#cc445e" }}>Signup</a>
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

export default LoginPhotoHero;
