import { useParams } from "react-router";
import Navbar from "../extra/Navbar";
import Loader from '../extra/LoaderAll';
import he from "he";
import { NavLink, useNavigate } from "react-router";
import { useEffect, useState } from "react";
function NoticeSinglePublic() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [sinnoticeData, setsinnoticeData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState("");
    useEffect(() => {
        getsinnoticeData(id);
        const carouselEl = document.querySelector('#carouselExampleIndicators')
        if (carouselEl && window.bootstrap) {
            new window.bootstrap.Carousel(carouselEl)
        }
    }, [id])
    async function getsinnoticeData(id) {
        try {
            const url = `http://rytonlocal-staging.cameraclub.website:8000/api/v1/club/public/notice/${id}`;
            const response = await fetch(url);
            const data = await response.json();
            setsinnoticeData(data.data || {});
        } finally {
            setIsLoading(false);
        }
    }
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        if (isNaN(date)) return "";
        const day = date.getDate();
        const month = date.toLocaleString("en-GB", { month: "long" });
        const year = date.getFullYear();
        const suffix = day % 10 === 1 && day !== 11 ? "st" :
            day % 10 === 2 && day !== 12 ? "nd" :
                day % 10 === 3 && day !== 13 ? "rd" : "th";
        return `${day}${suffix} ${month} ${year}`;
    };
    console.log(sinnoticeData.clubNotice)
    return (
        <>
            <div className="ryton-public" style={{ backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, fontFamily: sinnoticeData?.clubSettings?.original?.data?.settings?.fonts }}>
                <Loader show={isLoading} />
                {!isLoading && (
                    <div>
                        <nav className="navbar navbar-expand-lg custom-navbar shadow-sm" style={{ position: 'sticky', top: '0', zIndex: '5001', backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, height: '100px' }}>
                            <Navbar />
                        </nav>
                        <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
                            <div className="carousel-indicators">
                                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                            </div>
                            <div className="carousel-inner">
                                <div className="carousel-item active">
                                    {
                                        sinnoticeData?.clubSettings?.original?.data?.settings?.cover_images?.length>0 && (
                                            <div className="hero-section" style={{ backgroundImage: `url(${sinnoticeData?.clubSettings?.original?.data?.settings?.cover_images[3]?.image_medium_url})` }}>
                                                <div className="hero-overlay">
                                                    <div className="events-card">
                                                        <p className="date" style={{ textAlign: 'left', marginTop: '140px', marginBottom: '30px', }}>
                                                            Upcoming Notice | {formatDate(sinnoticeData?.clubNotice?.original?.data?.created_at)}
                                                        </p>
                                                        <h5 style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, marginBottom: '20px', }}>
                                                            {he.decode(sinnoticeData?.clubNotice?.original?.data?.title)}
                                                        </h5>
                                                    </div>
                                                    <p className="text-secondaryy" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, marginBottom: '30px', }}>
                                                        {he.decode(sinnoticeData?.clubNotice?.original?.data?.description)}
                                                    </p>
                                                    <div className="button-group mt-3 d-flex">
                                                        <button className="btn me-2" id="view" onClick={() => navigate(`/rytonnotice/${sinnoticeData.clubNotice?.original?.data?.id}`)} style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color, }}>
                                                            View Details
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                </div>
                            </div>
                        </div>
                        <div className="contents">
                            <section>
                                <div className="container" style={{ maxWidth: '1820px' }} id="heads">
                                    <div className="events-header">
                                        <nav className="breadcrumb">
                                            <NavLink to="/rytonnotice" className="events-title breadcrumb-item" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color, }}>
                                                Notices
                                            </NavLink>
                                            <span className="events-title breadcrumb-separator" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color, }}>
                                                &gt;
                                            </span>
                                            <span className="events-title breadcrumb-item active">
                                                {sinnoticeData?.clubNotice?.original?.data?.title}
                                            </span>
                                        </nav>
                                        <div className="search-bar">
                                            <i className="fas fa-search"></i>
                                            <input type="search" className="search-input" id="dt-search-1" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section>
                                <div className="container" style={{ maxWidth: '1820px' }} id="overall">
                                    <div className="row">
                                        <div className="col-md-8">
                                            <section>
                                                <div className="container" style={{ maxWidth: '1820px' }}>
                                                    <div className="card" style={{ border: 'none' }}>
                                                        <img src={sinnoticeData?.clubNotice?.original?.data?.featured_image_url} alt="Meeting" style={{ maxWidth: '850px', marginBottom: '50px', width: '100%', height: '350px', borderRadius: '8px' }} />
                                                        <div className="d-flex justify-content-between" style={{ width: '100%', maxWidth: '850px' }}>
                                                            <h5 className="head" style={{ fontFamily: 'Inter', fontWeight: '500', fontStyle: "Medium", fontSize: "28px", lineHeight: "100%", letterSpacing: "0%", color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>{sinnoticeData?.clubNotice?.original?.data?.title}</h5>
                                                            <div className="d-flex align-items-center gap-2 mb-1">
                                                                <img src={sinnoticeData?.clubNotice?.original?.data?.notice_type?.icon_url} style={{ width: '20px', height: '20px' }} />
                                                                <h5 className="head m-0" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color, fontWeight: '400', fontStyle: 'Regular', fontSize: '18px', lineHeight: '100%', letterSpacing: '0%' }}>{sinnoticeData?.clubNotice?.original?.data?.notice_type?.name}</h5>
                                                            </div>
                                                        </div>
                                                        <p id="edate" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color }}>{formatDate(sinnoticeData?.clubNotice?.original?.data?.created_at)}</p>
                                                        <p className="text-secondary" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color, maxWidth: '100%' }}>
                                                            {he.decode(sinnoticeData?.clubNotice?.original?.data?.description)}
                                                        </p>
                                                        <p className="text-secondary" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color, maxWidth: '100%' }}>
                                                            {he.decode(sinnoticeData?.clubNotice?.original?.data?.description)}
                                                        </p>
                                                        <p className="text-secondary" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color, maxWidth: '100%' }}>
                                                            {he.decode(sinnoticeData?.clubNotice?.original?.data?.description)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </section>
                                        </div>
                                        <div className="col-md-4">
                                            <section>
                                                <div className="container" style={{ maxWidth: '1820px' }} id="right">
                                                    <div className="more-card d-flex flex-column" id="eve">
                                                        <h5 className="head">Club News</h5>
                                                        {sinnoticeData?.clubNews?.length>0 ? (
                                                            <div className="event-list">
                                                                {sinnoticeData?.clubNews?.slice(0, 3).map((news) => (
                                                                    <div className="event-item" key={news.id} style={{ marginBottom: '20px' }}>
                                                                        {news.featured_image_url ? (
                                                                            <img className="img-fluid event-img" src={news.featured_image_url} alt={news.title} onError={(e) => { e.target.style.display = "none"; }} />
                                                                        ) : (
                                                                            <div className="event-proimg fallback-probox d-flex justify-content-center align-items-center">
                                                                            </div>
                                                                        )}
                                                                        <div className="event-details">
                                                                            <div className="event-info" style={{ display: 'flex', flexDirection: 'column' }}>
                                                                                <span id="ename">{news.title}</span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <div className="text-center text-muted py-4">
                                                                No news found.
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="more-card d-flex flex-column" id="eve">
                                                        <h5 className="head">Events</h5>
                                                        {sinnoticeData?.events?.length>0 ? (
                                                            <div className="event-list">
                                                                {sinnoticeData?.events?.map((ev) => (
                                                                    <div className="event-item" style={{ marginBottom: '20px' }}>
                                                                        <div className="col-md-2">
                                                                            {ev.featured_image_url ? (
                                                                                <img className="img-fluid event-img" src={ev.featured_image_url} alt={ev.title} onError={(e) => { e.target.style.display = "none"; }} />
                                                                            ) : (
                                                                                <div className="event-proimg fallback-probox d-flex justify-content-center align-items-center">
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <div className="event-details">
                                                                            <div className="col-md-5">
                                                                                <div className="event-info" style={{ display: 'flex', flexDirection: 'column' }}>
                                                                                    <span id="ename">{ev.name}</span>
                                                                                    <span id="espeaker" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color }}>Speaker: {ev.speaker}</span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-md-5">
                                                                                <div className="event-time" id="edate" style={{ width: '80%' }}>
                                                                                    <small className="event-date galtext" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color }}>{formatDate(ev.event_date)}</small><br />
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <div className="text-center text-muted py-4">
                                                                No events found.
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="more-card d-flex flex-column" id="eve">
                                                        <h5 className="head">Competitions</h5>
                                                        {sinnoticeData?.competitions?.length>0 ? (
                                                            <div className="event-list">
                                                                {sinnoticeData?.competitions?.map((comp) => (
                                                                    <div className="event-item" style={{ marginBottom: '20px' }}>
                                                                        <div className="col-md-2">
                                                                            {comp.featured_image_url ? (
                                                                                <img className="img-fluid event-img" src={comp.featured_image_url} alt={comp.title} onError={(e) => { e.target.style.display = "none"; }} />
                                                                            ) : (
                                                                                <div className="event-proimg fallback-probox d-flex justify-content-center align-items-center">
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <div className="event-details">
                                                                            <div className="col-md-5">
                                                                                <div className="event-info" style={{ display: 'flex', flexDirection: 'column' }}>
                                                                                    <span id="ename">{comp.name}</span>
                                                                                    <span id="espeaker" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color, }}>
                                                                                        Judge:{" "}
                                                                                        {comp.judges?.map((judge, index) => (
                                                                                            <span key={judge.id}>
                                                                                                {judge.first_name} {judge.last_name}
                                                                                                {index < comp.judges.length - 1 ? ", " : ""}
                                                                                            </span>
                                                                                        ))}
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-md-5">
                                                                                <div className="event-time" id="edate" style={{ width: '80%' }}>
                                                                                    <small className="event-date galtext" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color }}>{formatDate(comp.start_date)}</small><br />
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <div className="text-center text-muted py-4">
                                                                No competitions found.
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </section>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section id="joincontainer">
                                <div className="container" style={{ maxWidth: '1820px' }}>
                                    <div id="cls" className="join d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4" style={{ backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.secondary_color }}>
                                        <div>
                                            <h5 id="clubheading" className="heading" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>
                                                Ready to join the club & work on something exciting?
                                            </h5>
                                            <p id="clubsub" className="head" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color, marginBottom: '0px' }}>
                                                Join the club and let’s create something amazing.
                                            </p>
                                        </div>
                                        <button className="btn" id="join-club" onClick={() => navigate('/rytonclub')} style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color }}>
                                            Join Club
                                        </button>
                                    </div>
                                </div>
                            </section>
                            <section id="footer-section">
                                <div className="container" style={{ maxWidth: '1820px' }}>
                                    <div>
                                        <h5 id="footer-heading" className="heading footer-heading" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}> {sinnoticeData?.clubSettings?.original?.data?.settings?.footer_text} </h5>
                                        <p id="footer-description" className="head footer-description mx-auto" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}> {sinnoticeData?.clubSettings?.original?.data?.settings?.footer_description} </p>
                                    </div>
                                </div>
                            </section>
                            <section id="footer-section">
                                <div className="container">
                                    <div className="row align-items-center text-center text-md-start">
                                        <div className="col-12 col-md-4 mb-4 mb-md-0 text-md-end">
                                            <div className="contact-col">
                                                <h5 className="head mt-5 mb-5" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color, paddingBottom: '10px' }}>Contact</h5>
                                                <div className="contact-item mb-3 d-flex justify-content-md-end justify-content-center align-items-center" id="cla" style={{ paddingBottom: '10px' }}>
                                                    <p className="footer-text mb-0" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}> {sinnoticeData?.clubSettings?.original?.data?.club?.address} </p>
                                                    <div className="icon-circles ms-3" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color }}>
                                                        <i className="fas fa-map-marker-alt"></i>
                                                    </div>
                                                </div>
                                                <div className="contact-item mb-3 d-flex justify-content-md-end justify-content-center align-items-center" id="cla" style={{ paddingBottom: '10px' }}>
                                                    <p className="footer-text mb-0" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}> {sinnoticeData?.clubSettings?.original?.data?.club?.phone} </p>
                                                    <div className="icon-circles ms-3" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color }}>
                                                        <i className="fas fa-phone"></i>
                                                    </div>
                                                </div>
                                                <div className="contact-item d-flex justify-content-md-end justify-content-center align-items-center" id="cla">
                                                    <p className="footer-text mb-0" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}> {sinnoticeData?.clubSettings?.original?.data?.club?.email} </p>
                                                    <div className="icon-circles ms-3" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.accent_color }}>
                                                        <i className="fas fa-envelope"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-4 mb-4 mb-md-0 text-center" style={{ paddingTop: '-10px' }}>
                                            <img src={sinnoticeData?.clubSettings?.original?.data?.settings?.footer_img_url} alt="sample" className="footer-img" />
                                        </div>
                                        <div className="col-12 col-md-4">
                                            <div className="social-col">
                                                <h5 className="head mb-4 text-md-start text-center" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color, paddingBottom: '10px' }}>Social Links</h5>
                                                <div className="social-item d-flex align-items-center justify-content-md-start justify-content-center" id="cle">
                                                    <div className="ficon-circles me-3" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>
                                                        <i className="fab fa-facebook-f"></i>
                                                    </div>
                                                    <div id="facebook">
                                                        <p className="footer-text head" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>Facebook</p>
                                                        <a href="fb_link" target="_blank" className="footer-link" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>
                                                            {sinnoticeData?.clubSettings?.original?.data?.settings?.fb_link}
                                                        </a>
                                                    </div>
                                                </div>
                                                <div className="social-item d-flex align-items-center justify-content-md-start justify-content-center" id="cle">
                                                    <div className="ficon-circles me-3" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>
                                                        <i className="fab fa-instagram"></i>
                                                    </div>
                                                    <div id="facebook">
                                                        <p className="footer-text head" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>Instagram</p>
                                                        <a href="insta_link" target="_blank" className="footer-link" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>
                                                            {sinnoticeData?.clubSettings?.original?.data?.settings?.insta_link}
                                                        </a>
                                                    </div>
                                                </div>
                                                <div className="social-item d-flex align-items-center justify-content-md-start justify-content-center" id="cle">
                                                    <div className="ficon-circles me-3" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.background_color, backgroundColor: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>
                                                        <span className="flickr-dots"><i className="fa fa-circle"></i><i className="fa fa-circle"></i></span>
                                                    </div>
                                                    <div id="facebook">
                                                        <p className="footer-text head" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>Flickr</p>
                                                        <a href="flickr_link" className="footer-link" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color }}>
                                                            {sinnoticeData?.clubSettings?.original?.data?.settings?.flickr_link}
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <footer className="site-footer">
                                <div className="footer-content">
                                    <p className="memtext" id="fcopy">Copyright &copy; 2025 – {sinnoticeData?.clubSettings?.original?.data?.club?.club_name} </p>
                                    <p className="memtext">Powered by <a href="https://cameraclub.website" target="_blank" style={{ color: sinnoticeData?.clubSettings?.original?.data?.settings?.text_color, fontWeight: 'bold' }}>cameraclub.website</a></p>
                                </div>
                            </footer>
                        </div>
                    </div>
                )
                }
            </div>
        </>
    )
}
export default NoticeSinglePublic
