import { useEffect, useState } from "react";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors } from "../shell/mobileStyles";

function formatDate(date) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", { month: "short", day: "2-digit", year: "numeric" });
}

function NotificationsList() {
    const [isLoading, setIsLoading] = useState(true);
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get("/notifications");
                const list = response.data?.data?.data || response.data?.data || [];
                setNotifications(Array.isArray(list) ? list : []);
            } catch (error) {
                console.error("Notifications load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    const markAllRead = async () => {
        try {
            await apiClient.post("/notifications/read-all");
            setNotifications((prev) => prev.map((n) => ({ ...n, read_at: n.read_at || new Date().toISOString() })));
        } catch (error) {
            console.error("Mark all read error:", error);
        }
    };

    const markRead = async (id) => {
        try {
            await apiClient.patch(`/notifications/${id}/read`);
            setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read_at: new Date().toISOString() } : n)));
        } catch (error) {
            console.error("Mark read error:", error);
        }
    };

    if (isLoading) return <Loader show={true} />;

    return (
        <div style={page}>
            <BackHeader title="Notifications" />
            <div style={{ padding: "0 20px" }}>
                <div style={{ display: "flex", gap: "16px", marginBottom: "10px" }}>
                    <strong style={{ color: colors.accent, borderBottom: `2px solid ${colors.accent}`, paddingBottom: "8px" }}>All</strong>
                </div>
                {notifications.length === 0 ? (
                    <p style={{ color: "#999" }}>No notifications yet.</p>
                ) : (
                    notifications.map((n) => (
                        <div key={n.id} onClick={() => markRead(n.id)} style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "14px 0", borderBottom: `1px solid ${colors.border}`, cursor: "pointer" }}>
                            <img src={n.actor?.profile_image_url || "/placeholder.jpg"} alt="" style={{ width: "36px", height: "36px", borderRadius: "50%" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                            <div style={{ flex: 1 }}>
                                <span style={{ fontSize: "13px", color: colors.text }}><strong>{n.actor?.name || n.title}</strong> {n.message || n.body}</span>
                                <div style={{ fontSize: "11px", color: "#999", marginTop: "4px" }}>{formatDate(n.created_at)}</div>
                            </div>
                            {!n.read_at && <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: colors.accent, marginTop: "4px" }} />}
                        </div>
                    ))
                )}
            </div>
            <div style={{ textAlign: "center", padding: "20px" }}>
                <button type="button" onClick={markAllRead} style={{ background: "none", border: "none", color: colors.accent, fontSize: "13px" }}>Mark all as read</button>
            </div>
        </div>
    );
}

export default NotificationsList;
