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

function GearDetail() {
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [gear, setGear] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get(`/gears/${id}`);
                setGear(response.data?.data || response.data || null);
            } catch (error) {
                console.error("Gear detail error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        if (id) load();
    }, [id]);

    if (isLoading) return <Loader show={true} />;
    if (!gear) return <div style={page}><BackHeader title="Gear" /><p style={{ padding: "20px", color: "#999" }}>Not found.</p></div>;

    return (
        <div style={page}>
            <BackHeader title="Add Gear" />
            <div style={{ padding: "0 20px" }}>
                {gear.image_url && <img src={gear.image_url} alt="" style={{ width: "100%", borderRadius: "12px", marginBottom: "16px" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />}
                <strong style={{ fontSize: "18px", color: colors.text }}>{gear.model_name || gear.title}</strong>
                <p style={{ color: "#999", fontSize: "13px" }}>{gear.description}</p>

                <div style={card}>
                    <h5 style={{ color: colors.accent, marginTop: 0 }}>Basic Gear Information</h5>
                    <Field label="Category" value={gear.category?.name || gear.category} />
                    <Field label="System" value={gear.system} />
                    <Field label="Type" value={gear.type} />
                    <Field label="Model Name" value={gear.model_name} />
                </div>

                <div style={card}>
                    <h5 style={{ color: colors.accent, marginTop: 0 }}>Purchase &amp; Ownership Details</h5>
                    <Field label="Brought for (Price)" value={gear.purchase_price ? `£ ${gear.purchase_price}` : null} />
                    <Field label="Purchase Date" value={formatDate(gear.purchase_date)} />
                    <Field label="Dealer" value={gear.dealer} />
                    <Field label="Serial Number" value={gear.serial_number} />
                </div>
            </div>
        </div>
    );
}

export default GearDetail;
