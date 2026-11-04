import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import apiClient from "../../api/axios";
import Loader from "../../extra/LoaderAll";
import BackHeader from "../shell/BackHeader";
import { page, colors, card, primaryBtn } from "../shell/mobileStyles";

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

function CompetitionDetail() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [comp, setComp] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                const response = await apiClient.get(`/member-admin/competition/${id}`);
                setComp(response.data?.data || response.data || null);
            } catch (error) {
                console.error("Competition detail error:", error);
            } finally {
                setIsLoading(false);
            }
        }
        if (id) load();
    }, [id]);

    if (isLoading) return <Loader show={true} />;
    if (!comp) return <div style={page}><BackHeader title="Competition" /><p style={{ padding: "20px", color: "#999" }}>Not found.</p></div>;

    return (
        <div style={page}>
            <BackHeader title="Competition" />
            <div style={{ padding: "0 20px" }}>
                <img src={comp.featured_thumb_url || comp.featured_image_url || "/placeholder.jpg"} alt="" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "12px" }} onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }} />
                <h3 style={{ color: colors.text, margin: "14px 0 0" }}>{comp.name}</h3>
                <div style={{ color: colors.accent, fontSize: "13px", margin: "4px 0" }}>{comp.club?.club_name}</div>
                <small style={{ color: "#999" }}><i className="fa-regular fa-calendar"></i> {formatDate(comp.start_date)}</small>

                <div style={{ ...card, marginTop: "16px" }}>
                    <h5 style={{ color: colors.accent, marginTop: 0 }}>About Competition</h5>
                    <Field label="Competition Type" value={comp.competition_type?.name} />
                    <Field label="Status" value={comp.status} />
                    <Field label="Judging Type" value={comp.judging_type?.name} />
                    <Field label="Competition Description" value={comp.description?.replace(/<[^>]*>/g, "") || "Join us for an engaging competition that brings creativity directly to you. Whether you're at home or on the go, this session offers a convenient way to showcase your skills."} />
                </div>

                <div style={card}>
                    <h5 style={{ color: colors.accent, marginTop: 0 }}>Submission Rules</h5>
                    <Field label="Start Date & Time" value={formatDate(comp.start_date)} />
                    <Field label="Submission Deadline" value={formatDate(comp.submission_deadline)} />
                    <Field label="Allowed Image Formats" value={comp.allowed_image_formats} />
                    <Field label="Max File Size" value={comp.max_file_size ? `${comp.max_file_size}MB/image` : null} />
                </div>

                <div style={{ margin: "20px 0" }}>
                    <button type="button" onClick={() => navigate(`/photographer-app/competitions/${id}/upload`)} style={primaryBtn}>Enter Competition</button>
                </div>
            </div>
        </div>
    );
}

export default CompetitionDetail;
