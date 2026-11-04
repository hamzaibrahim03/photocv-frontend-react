import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, card } from "../shell/mobileStyles";

function formatDate(date) {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

function BookingDetail() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [booking, setBooking] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get(`/booking/${id}`);
                setBooking(response.data?.data || response.data || null);
            } catch (error) {
                console.error("Booking detail load error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        if (id) load();
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm("Delete this booking?")) return;
        try {
            await apiClient.delete(`/booking/${id}`);
            navigate(-1);
        } catch (error) {
            console.error("Delete booking error:", error);
        }
    };

    if (isLoading) return <Loader show={true} />;
    if (!booking) return <div style={page}><BackHeader title="Booking" /><p style={{ padding: "20px", color: "#999" }}>Booking not found.</p></div>;

    const field = (label, value) => (
        <div style={{ marginBottom: "16px" }}>
            <div style={{ color: colors.accent, fontSize: "13px", fontWeight: 600 }}>{label}</div>
            <div style={{ color: colors.text }}>{value || "-"}</div>
        </div>
    );

    return (
        <div style={page}>
            <BackHeader
                title={booking.title || "Booking"}
                actions={<>
                    <button type="button" onClick={() => navigate(`/photographer-app/bookings/${id}/edit`)} style={{ background: "#fde8ec", color: colors.accent, border: "none", borderRadius: "8px", width: "34px", height: "34px" }}><i className="fa-regular fa-pen-to-square"></i></button>
                    <button type="button" onClick={handleDelete} style={{ background: colors.accent, color: "#fff", border: "none", borderRadius: "8px", width: "34px", height: "34px" }}><i className="fa-regular fa-trash-can"></i></button>
                </>}
            />
            <div style={{ padding: "0 20px" }}>
                <div style={{ display: "flex", gap: "8px", margin: "4px 0 16px" }}>
                    <span style={{ fontSize: "11px", background: "#d6f0da", color: "#2f7d4f", borderRadius: "10px", padding: "3px 10px" }}>{booking.booking_status || "Pending"}</span>
                    <span style={{ fontSize: "11px", background: "#eee", color: "#666", borderRadius: "10px", padding: "3px 10px" }}>{booking.booking_type?.name || "Booking"}</span>
                </div>
                <div style={card}>
                    <h5 style={{ color: colors.accent, marginTop: 0 }}>Client Information</h5>
                    {field("Client Name", booking.client_name)}
                    {field("Contact Number", booking.contact_number)}
                    {field("Email Address", booking.email)}
                    {field("Secondary Contact Number", booking.secondary_contact_number)}
                    {field("Address/Venue", booking.address)}
                </div>
                <div style={card}>
                    <h5 style={{ color: colors.accent, marginTop: 0 }}>Booking Schedule</h5>
                    {field("Event Date", formatDate(booking.event_date))}
                    {field("Pre-Event Meeting Date", formatDate(booking.pre_event_meeting_date))}
                    {field("Start Time", booking.start_time)}
                </div>
            </div>
        </div>
    );
}

export default BookingDetail;
