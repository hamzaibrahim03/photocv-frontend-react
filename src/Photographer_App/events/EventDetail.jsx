import { useEffect, useState } from "react";
import { useParams } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, card } from "../shell/mobileStyles";

function formatDate(date) {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

function Field({ label, value }) {
    if (!value) return null;
    return (
        <div style={{ marginBottom: "14px" }}>
            <div style={{ color: colors.accent, fontSize: "13px", fontWeight: 600 }}>{label}</div>
            <div style={{ color: colors.text, fontSize: "13px" }}>{value}</div>
        </div>
    );
}

function EventDetail() {
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [event, setEvent] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get(`/member-admin/event/${id}`);
                setEvent(response.data?.data || response.data || null);
            } catch (error) {
                console.error("Event detail error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        if (id) load();
    }, [id]);

    if (isLoading) return <Loader show={true} />;
    if (!event) return <div style={page}><BackHeader title="Event" /><p style={{ padding: "20px", color: "#999" }}>Not found.</p></div>;

    return (
        <div style={page}>
            <BackHeader title="Event" />
            <div style={{ padding: "0 20px" }}>
                <img src={event.featured_thumb_url || event.featured_image_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "12px" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                <h3 style={{ color: colors.text, margin: "14px 0 0" }}>{event.name}</h3>
                <div style={{ color: colors.accent, fontSize: "13px", margin: "4px 0" }}>{event.club?.club_name}</div>
                <small style={{ color: "#999" }}><i className="fa-regular fa-calendar"></i> {formatDate(event.event_date)}</small>

                <div style={{ ...card, marginTop: "16px" }}>
                    <h5 style={{ color: colors.accent, marginTop: 0 }}>About Event</h5>
                    <Field label="Description" value={event.description?.replace(/<[^>]*>/g, "") || "Join us for an engaging event that brings creativity directly to you. Whether you're at home or on the go, this session offers a convenient way to showcase your skills."} />
                    <Field label="Event Speaker" value={event.speaker} />
                    <Field label="Event Duration" value={event.duration} />
                    <Field label="Event Speaker Club" value={event.speaker_club} />
                    <Field label="Event Speaker Qualification" value={event.speaker_qualification} />
                </div>
            </div>
        </div>
    );
}

export default EventDetail;
