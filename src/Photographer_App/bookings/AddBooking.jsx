import { useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../../api/axios";
import BackHeader from "../shell/BackHeader";
import { page, inputStyle, labelStyle, primaryBtn } from "../shell/mobileStyles";

const initialForm = {
    title: "", bookingTypeId: "", leadSourceId: "", status: "pending",
    clientName: "", contactNumber: "", email: "", secondaryContact: "", address: "",
};

function AddBooking() {
    const navigate = useNavigate();
    const [form, setForm] = useState(initialForm);
    const [isSaving, setIsSaving] = useState(false);
    const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await apiClient.post("/booking", {
                title: form.title,
                booking_status: form.status,
                client_name: form.clientName,
                contact_number: form.contactNumber,
                email: form.email,
                secondary_contact_number: form.secondaryContact,
                address: form.address,
            });
            navigate(-1);
        } catch (error) {
            console.error("Add booking error:", error);
            alert(error.response?.data?.message || "Unable to save booking.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={page}>
            <BackHeader title="Add Booking" />
            <div style={{ padding: "0 20px" }}>
                <h5 style={{ color: "#cc445e", marginTop: "10px" }}>Basic Booking Information</h5>
                <label style={labelStyle}>Booking Title</label>
                <input type="text" placeholder="Text here..." value={form.title} onChange={(e) => update("title", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Booking Type</label>
                <select value={form.bookingTypeId} onChange={(e) => update("bookingTypeId", e.target.value)} style={inputStyle}><option value="">- Select -</option></select>
                <label style={labelStyle}>Lead Source</label>
                <select value={form.leadSourceId} onChange={(e) => update("leadSourceId", e.target.value)} style={inputStyle}><option value="">- Select -</option></select>
                <label style={labelStyle}>Booking Status</label>
                <select value={form.status} onChange={(e) => update("status", e.target.value)} style={inputStyle}>
                    <option value="pending">- Select -</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="tentative">Tentative</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                </select>

                <h5 style={{ color: "#cc445e", marginTop: "24px" }}>Client Information</h5>
                <label style={labelStyle}>Client Name</label>
                <input type="text" placeholder="Text here..." value={form.clientName} onChange={(e) => update("clientName", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Contact Number</label>
                <input type="text" placeholder="Text here..." value={form.contactNumber} onChange={(e) => update("contactNumber", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Secondary Contact Number</label>
                <input type="text" placeholder="Text here..." value={form.secondaryContact} onChange={(e) => update("secondaryContact", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Email Address</label>
                <input type="email" placeholder="Text here..." value={form.email} onChange={(e) => update("email", e.target.value)} style={inputStyle} />
                <label style={labelStyle}>Address/Venue</label>
                <textarea rows={2} placeholder="Text here..." value={form.address} onChange={(e) => update("address", e.target.value)} style={inputStyle} />

                <div style={{ marginTop: "26px" }}>
                    <button type="button" disabled={isSaving} onClick={handleSave} style={primaryBtn}>{isSaving ? "Saving..." : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default AddBooking;
