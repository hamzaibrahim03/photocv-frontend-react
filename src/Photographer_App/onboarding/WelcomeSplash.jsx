import { useNavigate } from "react-router";
import banner from "../../assets/images/topics/night.jpg";
import photoLogo from "../../assets/images/photo.png";

function WelcomeSplash() {
    const navigate = useNavigate();
    return (
        <div style={{ maxWidth: "430px", margin: "0 auto", minHeight: "100vh", position: "relative", background: `linear-gradient(0deg, #1a120e 10%, rgba(26,18,14,0.3) 60%), url(${banner})`, backgroundSize: "cover", backgroundPosition: "center", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "40px 30px", textAlign: "center" }}>
            <img src={photoLogo} alt="photo.cv" style={{ height: "40px", margin: "0 auto 20px", filter: "brightness(0) invert(1)" }} />
            <h2 style={{ color: "#fff", fontWeight: 700 }}>Welcome to Photo.cv</h2>
            <p style={{ color: "#ddd", fontSize: "14px" }}>Capture, Connect, and Share<br />Your Passion for Photography</p>
            <button type="button" onClick={() => navigate("/admin/login")} style={{ background: "#cc445e", color: "#fff", border: "none", borderRadius: "10px", padding: "13px", marginTop: "20px", fontWeight: 600 }}>Login</button>
            <button type="button" onClick={() => navigate("/admin/signup")} style={{ background: "#99816b", color: "#fff", border: "none", borderRadius: "10px", padding: "13px", marginTop: "10px", fontWeight: 600 }}>Signup</button>
        </div>
    );
}

export default WelcomeSplash;
