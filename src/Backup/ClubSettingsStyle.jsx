import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import apiClient from "../api/axios";
import NavigationRoute from "../Club_Admin/NavigationRoute";
import Loader from "../extra/LoaderAll";
import HeaderRoute from "../Club_Admin/HeaderRoute";

const ALL_SECTIONS = ['News', 'Events', 'Galleries', 'Competitions'];
const initialFormData = {
    name: '',
    tagline: '',
    about: '',
    contact_details: '',
    domain_type: 'customdomain',
    domain_name: '',
    timezone_offset: '+05:00',
    privacy: 'Public',
    header_title: '',
    footer_title: '',
    header_description: '',
    footer_description: '',
    registration: 'Open',
    directory_visibility: 'Visible',
    comments: 'Enable',
    likes: 'Enable',
    sections: [],
    homepage: 'All',
    reminder: 'All',
    email: '',
    phone: '',
    address: '',
    facebook_enabled: false,
    facebook_url: '',
    instagram_enabled: false,
    instagram_url: '',
    flickr_enabled: false,
    flickr_url: '',
    privacy_policy_url: '',
    cookies_enabled: false,
    cookies_notes: '',
    data_collection_enabled: false,
    data_collection_notes: '',
    allow_reporting: false,
    reporting_notes: '',
};

const PRESET_THEMES = {
    Default: { text: '#333333', primary: '#7FA483', background: '#FFFFFF', secondary: '#ECEDE6', accent: '#DD9757' },
    Greenish: { text: '#2f3b2f', primary: '#6b8f71', background: '#f1f6f1', secondary: '#cfe0d1', accent: '#3f7d4b' },
    Blueish: { text: '#2a3542', primary: '#5c7a99', background: '#eef3f8', secondary: '#cfdce8', accent: '#2f6fa8' },
    Greys: { text: '#333333', primary: '#8c8c8c', background: '#f4f4f4', secondary: '#dcdcdc', accent: '#595959' },
    5: { text: '#3a2e26', primary: '#b08968', background: '#faf3ea', secondary: '#e9d8c3', accent: '#d97e3d' },
    6: { text: '#2e2e3a', primary: '#7a6b99', background: '#f3f1f8', secondary: '#dcd4ec', accent: '#5e4b99' },
    7: { text: '#3a2e2e', primary: '#b06868', background: '#faf0f0', secondary: '#eacfcf', accent: '#a83f3f' },
};

const COLOR_ROLES = [
    { key: 'text', label: 'Text' },
    { key: 'primary', label: 'Primary' },
    { key: 'background', label: 'Background' },
    { key: 'secondary', label: 'Secondary' },
    { key: 'accent', label: 'Accent' },
];

const FONT_PRESETS = [
    { key: 'montserrat', heading: 'Montserrat', body: 'Charter' },
    { key: 'crimson', heading: 'Crimson Text', body: 'Oxygen' },
    { key: 'raleway', heading: 'Raleway', body: 'Roboto Slab' },
    { key: 'tahoma', heading: 'Tahoma', body: 'Bodu' }
];

const FONT_COMBO_POOL = [
    { heading: 'Playfair Display', subheading: 'Roboto Slab', body: 'Roboto' },
    { heading: 'Quando', subheading: 'Roboto Slab', body: 'Roboto' },
    { heading: 'Racing Sans One', subheading: 'Inter Tight', body: 'Inter' },
    { heading: 'Cormorant Garamond', subheading: 'Lato', body: 'Lato' },
    { heading: 'Abril Fatface', subheading: 'Mulish', body: 'Mulish' },
    { heading: 'Josefin Sans', subheading: 'Nunito Sans', body: 'Nunito Sans' },
    { heading: 'Libre Baskerville', subheading: 'Source Sans Pro', body: 'Source Sans Pro' },
    { heading: 'DM Serif Display', subheading: 'DM Sans', body: 'DM Sans' },
];

const GOOGLE_FONT_FAMILIES = [
    'Montserrat:wght@400;600;700', 'Charter', 'Crimson+Text:wght@400;600', 'Oxygen',
    'Raleway:wght@400;600;700', 'Roboto+Slab:wght@400;600', 'Playfair+Display:wght@400;700',
    'Roboto:wght@400;600', 'Quando', 'Racing+Sans+One', 'Inter+Tight:wght@400;600', 'Inter:wght@400;600',
    'Cormorant+Garamond:wght@400;600', 'Lato:wght@400;600', 'Abril+Fatface', 'Mulish:wght@400;600',
    'Josefin+Sans:wght@400;600', 'Nunito+Sans:wght@400;600', 'Libre+Baskerville:wght@400;700',
    'Source+Sans+Pro:wght@400;600', 'DM+Serif+Display', 'DM+Sans:wght@400;600',
];

function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const toHex = (x) => Math.round(255 * x).toString(16).padStart(2, '0');
    return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function randomColorForRole(role, hue) {
    switch (role) {
        case 'text': return hslToHex(hue, 20, 20);
        case 'primary': return hslToHex(hue, 40, 45);
        case 'background': return hslToHex(hue, 25, 97);
        case 'secondary': return hslToHex(hue, 30, 80);
        case 'accent': return hslToHex((hue + 150) % 360, 55, 48);
        default: return '#000000';
    }
}

function randomPalette() {
    const hue = Math.floor(Math.random() * 360);
    const palette = {};
    COLOR_ROLES.forEach(({ key }) => { palette[key] = randomColorForRole(key, hue); });
    return palette;
}

function generatePalettes(count = 6) {
    return Array.from({ length: count }, () => ({ id: Math.random().toString(36).slice(2), colors: randomPalette() }));
}

function pickFontCombos(count = 4) {
    const shuffled = [...FONT_COMBO_POOL].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

function Swatch({ color }) {
    return <span style={{ display: 'inline-block', width: '20px', height: '20px', borderRadius: '4px', backgroundColor: color, border: '1px solid rgba(0,0,0,0.1)' }}></span>;
}

function ClubSettingsStyle() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState(initialFormData);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [logos, setLogos] = useState(null);
    const [banner, setBanner] = useState(null);
    const [favicon, setFavicon] = useState(null);
    const [existingImages, setExistingImages] = useState({});
    const [galleryImages, setGalleryImages] = useState([]);
    const [newGalleryFiles, setNewGalleryFiles] = useState([]);

    const [selectedTheme, setSelectedTheme] = useState('Default');
    const [colors, setColors] = useState(PRESET_THEMES.Default);
    const [fontCombo, setFontCombo] = useState(FONT_PRESETS[0]);

    const [showGenerator, setShowGenerator] = useState(false);
    const [generatedPalettes, setGeneratedPalettes] = useState([]);
    const [generatedFontCombos, setGeneratedFontCombos] = useState([]);

    const [isCustomFont, setIsCustomFont] = useState(false);
    const [loadedCustomFonts, setLoadedCustomFonts] = useState(() => new Set());
    const [totalMembers, setTotalMembers] = useState(0);
    const [nextEventDays, setNextEventDays] = useState(null);
    const [locked, setLocked] = useState({ domain: false, facebook: false, instagram: false, flickr: false });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const toggleSection = (section) => {
        setFormData((prev) => ({
            ...prev,
            sections: prev.sections.includes(section)
                ? prev.sections.filter((s) => s !== section)
                : [...prev.sections, section],
        }));
    };

    const applyTheme = (name) => {
        setSelectedTheme(name);
        if (PRESET_THEMES[name]) setColors(PRESET_THEMES[name]);
    };

    const updateColorRole = (role, value) => {
        setColors((prev) => ({ ...prev, [role]: value }));
        setSelectedTheme('Custom');
    };

    const openGenerator = () => {
        setGeneratedPalettes(generatePalettes());
        setGeneratedFontCombos(pickFontCombos());
        setShowGenerator(true);
    };

    const regenerateSwatch = (paletteId, role) => {
        setGeneratedPalettes((prev) => prev.map((p) => {
            if (p.id !== paletteId) return p;
            const hue = Math.floor(Math.random() * 360);
            return { ...p, colors: { ...p.colors, [role]: randomColorForRole(role, hue) } };
        }));
    };

    const applySwatch = (palette, role) => {
        updateColorRole(role, palette.colors[role]);
    };

    const applyPalette = (palette) => {
        setColors(palette.colors);
        setSelectedTheme('Custom');
    };

    const regenerateAll = () => {
        setGeneratedPalettes(generatePalettes());
        setGeneratedFontCombos(pickFontCombos());
    };

    const loadSettings = async () => {
        setIsLoading(true);
        try {
            const [generalRes, appearanceRes, membershipRes, contentRes, privacyRes, dashboardRes] = await Promise.all([
                apiClient.get('/club-settings-general'),
                apiClient.get('/club-settings-appearance'),
                apiClient.get('/club-settings-membership'),
                apiClient.get('/club-settings-content'),
                apiClient.get('/club-settings-privacy'),
                apiClient.get('/club/dashboard'),
            ]);

            const general = generalRes.data?.data || generalRes.data;
            if (general) setFormData((prev) => ({ ...prev, ...general }));

            const membership = membershipRes.data?.data || membershipRes.data;
            if (membership) setFormData((prev) => ({ ...prev, ...membership }));

            const content = contentRes.data?.data || contentRes.data;
            if (content) {
                setFormData((prev) => ({
                    ...prev,
                    ...content,
                    sections: Array.isArray(content.sections) ? content.sections : prev.sections,
                }));
            }

            setLocked({
                domain: !!general?.domain_name,
                facebook: !!content?.facebook_url,
                instagram: !!content?.instagram_url,
                flickr: !!content?.flickr_url,
            });

            const privacy = privacyRes.data?.data || privacyRes.data;
            if (privacy) setFormData((prev) => ({ ...prev, ...privacy }));

            const appearance = appearanceRes.data?.data || appearanceRes.data;
            if (appearance) {
                setFormData((prev) => ({
                    ...prev,
                    header_title: appearance.header_title || '',
                    footer_title: appearance.footer_title || '',
                    header_description: appearance.header_description || '',
                    footer_description: appearance.footer_description || '',
                }));
                setExistingImages({
                    logos_url: appearance.logos_url || '',
                    banner_url: appearance.banner_url || '',
                    favicon_url: appearance.favicon_url || '',
                });
                setGalleryImages(Array.isArray(appearance.cover_images) ? appearance.cover_images : []);

                if (appearance.text_color || appearance.primary_color || appearance.background_color || appearance.secondary_color || appearance.accent_color) {
                    setColors({
                        text: appearance.text_color || PRESET_THEMES.Default.text,
                        primary: appearance.primary_color || PRESET_THEMES.Default.primary,
                        background: appearance.background_color || PRESET_THEMES.Default.background,
                        secondary: appearance.secondary_color || PRESET_THEMES.Default.secondary,
                        accent: appearance.accent_color || PRESET_THEMES.Default.accent,
                    });
                    const themeName = appearance.theme_colors;
                    setSelectedTheme(themeName && PRESET_THEMES[themeName] ? themeName : 'Custom');
                }
                if (appearance.fonts) {
                    try {
                        const parsed = JSON.parse(appearance.fonts);
                        if (parsed?.heading && parsed?.body) {
                            setFontCombo(parsed);
                            const isKnown = FONT_PRESETS.some((p) => p.heading === parsed.heading)
                                || FONT_COMBO_POOL.some((c) => c.heading === parsed.heading);
                            setIsCustomFont(!isKnown);
                        }
                    } catch { /* keep default */ }
                }
            }

            const dashboard = dashboardRes.data?.data || {};
            setTotalMembers(dashboard.total_members ?? 0);
            setNextEventDays(dashboard.upcoming_event_days_count?.remaining_days ?? null);
        } catch (error) {
            console.error('Club settings load error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadSettings();
    }, []);

    useEffect(() => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css2?${GOOGLE_FONT_FAMILIES.map((f) => `family=${f}`).join('&')}&display=swap`;
        document.head.appendChild(link);
        return () => document.head.removeChild(link);
    }, []);

    useEffect(() => {
        const names = [fontCombo.heading, fontCombo.body].filter(Boolean);
        const toLoad = names.filter((n) => !loadedCustomFonts.has(n));
        if (toLoad.length === 0) return;

        const timeout = setTimeout(() => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = `https://fonts.googleapis.com/css2?${toLoad.map((n) => `family=${n.replace(/ /g, '+')}:wght@400;600;700`).join('&')}&display=swap`;
            document.head.appendChild(link);
            setLoadedCustomFonts((prev) => new Set([...prev, ...toLoad]));
        }, 500);
        return () => clearTimeout(timeout);
    }, [fontCombo.heading, fontCombo.body, loadedCustomFonts]);

    const previewHeadingStyle = useMemo(() => ({ fontFamily: `'${fontCombo.heading}', serif`, color: colors.text }), [fontCombo, colors]);
    const previewBodyStyle = useMemo(() => ({ fontFamily: `'${fontCombo.body}', sans-serif`, color: colors.text }), [fontCombo, colors]);

    const handleSave = async () => {
        if (isSaving) return;
        setIsSaving(true);
        try {
            const appearancePayload = new FormData();
            appearancePayload.append('header_title', formData.header_title);
            appearancePayload.append('footer_title', formData.footer_title);
            appearancePayload.append('header_description', formData.header_description);
            appearancePayload.append('footer_description', formData.footer_description);
            appearancePayload.append('theme_colors', selectedTheme);
            appearancePayload.append('text_color', colors.text);
            appearancePayload.append('primary_color', colors.primary);
            appearancePayload.append('background_color', colors.background);
            appearancePayload.append('secondary_color', colors.secondary);
            appearancePayload.append('accent_color', colors.accent);
            appearancePayload.append('typography', fontCombo.heading);
            appearancePayload.append('fonts', JSON.stringify(fontCombo));
            if (logos) appearancePayload.append('logos', logos);
            if (banner) appearancePayload.append('banner', banner);
            if (favicon) appearancePayload.append('favicon', favicon);
            newGalleryFiles.forEach((file) => appearancePayload.append('cover_images[]', file));

            await Promise.all([
                apiClient.post('/club-settings-general', formData),
                apiClient.post('/club-settings-appearance', appearancePayload, { headers: { 'Content-Type': undefined } }),
                apiClient.post('/club-settings-membership', formData),
                apiClient.post('/club-settings-content', formData),
                apiClient.post('/club-settings-privacy', formData),
            ]);

            setLogos(null);
            setBanner(null);
            setFavicon(null);
            setNewGalleryFiles([]);
            await loadSettings();
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        } catch (error) {
            console.error('Club settings save error:', error);
            alert(error.response?.data?.message || 'Unable to save club settings.');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <Loader show={true} />;

    return (
        <>
            <NavigationRoute />
            <HeaderRoute title="Club" />
            <div className="content">
                <section>
                    <div className="container" style={{ maxWidth: "1820px" }}>
                        <div className="dashboard-card">
                            <div className="profile-card">
                                <div className="profile-left">
                                    <div className="profile-info">
                                        <small className="greeting">Viewing Core Club Settings</small>
                                        <h2 className="name">Club Settings</h2>
                                        <small className="role" style={{ color: "#cc445e" }}>All changes are applied instantly</small>
                                    </div>
                                </div>
                            </div>
                            <div className="card-section">
                                <div className="stat-card">
                                    <small className="ca-details">Members</small>
                                    <h3 className="number">{totalMembers}</h3>
                                </div>
                                <div className="event-cards">
                                    <small className="ca-details">Next Event</small>
                                    <div className="row">
                                        <div className="col-md-5"><h3 className="number">{nextEventDays !== null ? String(nextEventDays).padStart(2, "0") : "--"}</h3></div>
                                        <div className="days col-md-7"><span>days to go</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="container" style={{ maxWidth: "1820px" }}>
                        <div style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 0 10px rgba(0,0,0,0.06)", padding: "30px", marginTop: "20px" }}>
                            <h5 className="role" style={{ fontFamily: 'Inter', fontWeight: '400', fontSize: '32px', lineHeight: '100%', letterSpacing: '0%' }}>General Settings</h5>
                            <p style={{ fontFamily: 'Inter', fontWeight: '400', fontSize: '22.88px', lineHeight: '100%', letterSpacing: '0%', color: '#4C4036' }}>We need just a few basic details of the club</p>
                            <br /><br />
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="name"> Club Name </label>
                                    <input type="text" id="name" name="name" className="form-control" value={formData.name} onChange={handleChange} />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="tagline"> Club Tagline </label>
                                    <input type="text" id="tagline" name="tagline" className="form-control" value={formData.tagline} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="divider3"></div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="about"> About </label>
                                    <textarea id="about" name="about" className="form-control" value={formData.about} onChange={handleChange}></textarea>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="contact_details"> Contact Details </label>
                                    <textarea id="contact_details" name="contact_details" className="form-control" value={formData.contact_details} onChange={handleChange}></textarea>
                                </div>
                            </div>
                            <div className="divider3"></div>
                            <div className="row">
                                <div className="col-md-6">
                                    <label htmlFor="domain_type">Domain Type</label>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="premium-radio">
                                                <input type="radio" id="customdomain" name="domain_type" value="customdomain" checked={formData.domain_type === 'customdomain'} onChange={handleChange} disabled={locked.domain} />&nbsp;
                                                <label htmlFor="customdomain">
                                                    <div className="premium-radio-circle"></div>
                                                    <div className="premium-radio-content">
                                                        <div className="premium-radio-title">
                                                            Custom Domain
                                                        </div>
                                                    </div>
                                                </label>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="premium-radio">
                                                <input type="radio" id="Subdomain" name="domain_type" value="Subdomain" checked={formData.domain_type === 'Subdomain'} onChange={handleChange} disabled={locked.domain} />&nbsp;
                                                <label htmlFor="Subdomain">
                                                    <div className="premium-radio-circle"></div>
                                                    <div className="premium-radio-content">
                                                        <div className="premium-radio-title">
                                                            Sub Domain
                                                        </div>
                                                    </div>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="domain_name"> Domain Name </label>
                                    <input type="text" id="domain_name" name="domain_name" className="form-control" value={formData.domain_name} onChange={handleChange} readOnly={locked.domain} disabled={locked.domain} />
                                    {locked.domain && <small className="text-muted d-block">Domain is set and cannot be changed.</small>}
                                </div>
                            </div>
                            <div className="divider3"></div>
                            <div className="row">
                                <div className="col-md-6">
                                    <label htmlFor="timezone_offset"> Time Zone & Date </label>
                                    <select name="timezone_offset" id="timezone_offset" className="form-control" value={formData.timezone_offset} onChange={handleChange}>
                                        <option value="-12:00">(GMT -12:00) Eniwetok, Kwajalein</option>
                                        <option value="-11:00">(GMT -11:00) Midway Island, Samoa</option>
                                        <option value="-10:00">(GMT -10:00) Hawaii</option>
                                        <option value="-09:50">(GMT -9:30) Taiohae</option>
                                        <option value="-09:00">(GMT -9:00) Alaska</option>
                                        <option value="-08:00">(GMT -8:00) Pacific Time (US &amp; Canada)</option>
                                        <option value="-07:00">(GMT -7:00) Mountain Time (US &amp; Canada)</option>
                                        <option value="-06:00">(GMT -6:00) Central Time (US &amp; Canada), Mexico City</option>
                                        <option value="-05:00">(GMT -5:00) Eastern Time (US &amp; Canada), Bogota, Lima</option>
                                        <option value="-04:50">(GMT -4:30) Caracas</option>
                                        <option value="-04:00">(GMT -4:00) Atlantic Time (Canada), Caracas, La Paz</option>
                                        <option value="-03:50">(GMT -3:30) Newfoundland</option>
                                        <option value="-03:00">(GMT -3:00) Brazil, Buenos Aires, Georgetown</option>
                                        <option value="-02:00">(GMT -2:00) Mid-Atlantic</option>
                                        <option value="-01:00">(GMT -1:00) Azores, Cape Verde Islands</option>
                                        <option value="+00:00">(GMT) Western Europe Time, London, Lisbon, Casablanca</option>
                                        <option value="+01:00">(GMT +1:00) Brussels, Copenhagen, Madrid, Paris</option>
                                        <option value="+02:00">(GMT +2:00) Kaliningrad, South Africa</option>
                                        <option value="+03:00">(GMT +3:00) Baghdad, Riyadh, Moscow, St. Petersburg</option>
                                        <option value="+03:50">(GMT +3:30) Tehran</option>
                                        <option value="+04:00">(GMT +4:00) Abu Dhabi, Muscat, Baku, Tbilisi</option>
                                        <option value="+04:50">(GMT +4:30) Kabul</option>
                                        <option value="+05:00">(GMT +5:00) Ekaterinburg, Islamabad, Karachi, Tashkent</option>
                                        <option value="+05:50">(GMT +5:30) Bombay, Calcutta, Madras, New Delhi</option>
                                        <option value="+05:75">(GMT +5:45) Kathmandu, Pokhara</option>
                                        <option value="+06:00">(GMT +6:00) Almaty, Dhaka, Colombo</option>
                                        <option value="+06:50">(GMT +6:30) Yangon, Mandalay</option>
                                        <option value="+07:00">(GMT +7:00) Bangkok, Hanoi, Jakarta</option>
                                        <option value="+08:00">(GMT +8:00) Beijing, Perth, Singapore, Hong Kong</option>
                                        <option value="+08:75">(GMT +8:45) Eucla</option>
                                        <option value="+09:00">(GMT +9:00) Tokyo, Seoul, Osaka, Sapporo, Yakutsk</option>
                                        <option value="+09:50">(GMT +9:30) Adelaide, Darwin</option>
                                        <option value="+10:00">(GMT +10:00) Eastern Australia, Guam, Vladivostok</option>
                                        <option value="+10:50">(GMT +10:30) Lord Howe Island</option>
                                        <option value="+11:00">(GMT +11:00) Magadan, Solomon Islands, New Caledonia</option>
                                        <option value="+11:50">(GMT +11:30) Norfolk Island</option>
                                        <option value="+12:00">(GMT +12:00) Auckland, Wellington, Fiji, Kamchatka</option>
                                        <option value="+12:75">(GMT +12:45) Chatham Islands</option>
                                        <option value="+13:00">(GMT +13:00) Apia, Nukualofa</option>
                                        <option value="+14:00">(GMT +14:00) Line Islands, Tokelau</option>
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="privacy">Club Privacy</label>
                                    <div className="row mb-3">
                                        {[
                                            'Public',
                                            'Members Only',
                                            'Private'
                                        ].map(privacy => (
                                            <div className="col-md-4 mb-2" key={privacy}>
                                                <div className="premium-radio">
                                                    <input type="radio" id={`privacy-${privacy}`} name="privacy" value={privacy} checked={formData.privacy === privacy} onChange={handleChange} />
                                                    <label htmlFor={`privacy-${privacy}`}>
                                                        <div className="premium-radio-circle"></div>
                                                        <div className="premium-radio-content">
                                                            <div className="premium-radio-title">
                                                                {privacy}
                                                            </div>
                                                        </div>
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <h5 className="role" style={{ fontFamily: 'Inter', fontWeight: '400', fontSize: '32px', lineHeight: '100%', letterSpacing: '0%' }}>Appearance & Branding</h5>
                            <p style={{ fontFamily: 'Inter', fontWeight: '400', fontSize: '22.88px', lineHeight: '100%', letterSpacing: '0%', color: '#4C4036' }}>Each club has its own design Preference, let us know yours.</p>
                            <br /><br />
                            <div className="divider3"></div>

                            <div className="row">
                                <div className="col-md-6 mb-4">
                                    <h5>Theme & Colors</h5>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
                                        {[...Object.keys(PRESET_THEMES), 'Custom'].map((name) => (
                                            <label key={name} style={{ display: 'flex', flexDirection: 'column', gap: '6px', cursor: 'pointer', minWidth: '110px' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '6 px' }}>
                                                    <input type="radio" name="theme" value={name} checked={selectedTheme === name} onChange={() => applyTheme(name)} />
                                                    {name}
                                                </span>
                                                {name !== 'Custom' ? (
                                                    <span style={{ display: 'flex', borderRadius: '4px', overflow: 'hidden', height: '14px' }}>
                                                        {Object.values(PRESET_THEMES[name]).map((c, i) => (
                                                            <span key={i} style={{ flex: '1', backgroundColor: c }}></span>
                                                        ))}
                                                    </span>
                                                ) : (
                                                    <span style={{ fontSize: '12px', color: '#cc445e' }}>Pick your own below</span>
                                                )}
                                            </label>
                                        ))}
                                    </div>

                                    <div style={{ marginBottom: '8px', fontWeight: '600', color: '#4c4036' }}>Choose Specific Colours</div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                        {COLOR_ROLES.map(({ key, label }) => (
                                            <label key={key} className="btn" style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #e5ded7', borderRadius: '8px', padding: '8px 14px', cursor: 'pointer', position: 'relative' }}>
                                                <Swatch color={colors[key]} />
                                                {label}
                                                <input type="color" value={colors[key]} onChange={(e) => updateColorRole(key, e.target.value)} style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }} />
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="col-md-6 mb-4">
                                    <h5>Try the Look & Feel wizard</h5>
                                    <button type="button" className="btn" id="edit" onClick={openGenerator} style={{ width: '161px', maxWidth: '161px' }}>Generate Palettes</button>

                                    <h5 style={{ marginTop: '24px' }}>Typography & Fonts</h5>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                        {FONT_PRESETS.map((preset) => (
                                            <div key={preset.key} onClick={() => { setFontCombo(preset); setIsCustomFont(false); }} style={{ border: fontCombo.heading === preset.heading ? '2px solid #cc445e' : '1px solid #e5ded7', borderRadius: '8px', padding: '12px', cursor: 'pointer' }}>
                                                <div style={{ fontFamily: `'${preset.heading}', serif`, fontSize: '20px', textTransform: 'uppercase' }}>{preset.heading}</div>
                                                <div style={{ fontFamily: `'${preset.body}', sans-serif`, fontSize: '13px', textTransform: 'uppercase', color: '#99816b' }}>{preset.body}</div>
                                                <p style={{ fontFamily: `'${preset.body}', sans-serif`, fontSize: '11px', color: '#777', margin: '6px 0 0' }}>
                                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                                </p>
                                            </div>
                                        ))}
                                        <div onClick={() => setIsCustomFont(true)} style={{ border: isCustomFont ? '2px solid #cc445e' : '1px dashed #cc445e', borderRadius: '8px', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cc445e', cursor: 'pointer' }}>
                                            Custom
                                        </div>
                                    </div>

                                    {isCustomFont && (
                                        <div style={{ marginTop: '12px', border: '1px solid #e5ded7', borderRadius: '8px', padding: '12px' }}>
                                            <div className="row g-2">
                                                <div className="col-md-6">
                                                    <label className="form-label small mb-1">Heading font (any Google Font name)</label>
                                                    <input type="text" className="form-control" placeholder="e.g. Bebas Neue" value={fontCombo.heading} onChange={(e) => setFontCombo((prev) => ({ ...prev, heading: e.target.value }))} />
                                                </div>
                                                <div className="col-md-6">
                                                    <label className="form-label small mb-1">Body font (any Google Font name)</label>
                                                    <input type="text" className="form-control" placeholder="e.g. Work Sans" value={fontCombo.body} onChange={(e) => setFontCombo((prev) => ({ ...prev, body: e.target.value }))} />
                                                </div>
                                            </div>
                                            {(fontCombo.heading || fontCombo.body) && (
                                                <div style={{ marginTop: '10px', padding: '10px', background: '#f7f3ee', borderRadius: '6 px' }}>
                                                    <div style={{ fontFamily: `'${fontCombo.heading}', serif`, fontSize: '20px' }}>{fontCombo.heading || 'Heading preview'}</div>
                                                    <p style={{ fontFamily: `'${fontCombo.body}', sans-serif`, fontSize: '13px', color: '#777', margin: '4px 0 0' }}>
                                                        {fontCombo.body ? `${fontCombo.body} - Lorem ipsum dolor sit amet, consectetur adipiscing elit.` : 'Body preview'}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {showGenerator && (
                                <div style={{ background: '#fff', border: '1px solid #e5ded7', borderRadius: '10px', padding: '20px', marginBottom: '24px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <h5 style={{ color: '#cc445e', margin: '0' }}>Color Palette and Font Generator</h5>
                                            <p style={{ color: '#777', fontSize: '13px', margin: '4px 0 0' }}>Generate fresh color palettes and font combos based on your principles.</p>
                                        </div>
                                        <div className="button-group">
                                            <button type="button" className="btn" id="edit" style={{ width: '135px', maxWidth: '135px' }} onClick={regenerateAll}><i className="fas fa-rotate"></i> Regenerate</button>
                                            <button type="button" className="btn" id="e-view" onClick={() => setShowGenerator(false)}>Close</button>
                                        </div>
                                    </div>

                                    <h6 style={{ marginTop: '20px' }}>Theme & Colors</h6>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
                                        {generatedPalettes.map((palette, idx) => (
                                            <div key={palette.id} style={{ border: '1px solid #e5ded7', borderRadius: '8px', padding: '12px 25px' }}>
                                                <div style={{ fontSize: '12px', fontWeight: '600', color: '#99816b', marginBottom: '8px' }}>Color Option {String(idx + 1).padStart(2, '0')}</div>
                                                <div style={{ display: 'flex', gap: '18px', cursor: 'pointer' }} onClick={() => applyPalette(palette)} title="Apply this whole palette">
                                                    {COLOR_ROLES.map(({ key, label }) => (
                                                        <div key={key} style={{ textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
                                                            <div style={{ width: '34px', height: '28px', borderRadius: '6px', backgroundColor: palette.colors[key], border: '1px solid rgba(0,0,0,0.1)', cursor: 'pointer' }} onClick={() => applySwatch(palette, key)} title={`Use this ${label.toLowerCase()} color`}></div>
                                                            <div style={{ fontSize: '9px', color: '#999', marginTop: '2 px' }}>{label}</div>
                                                            <button type="button" onClick={() => regenerateSwatch(palette.id, key)} style={{ border: 'none', background: 'none', color: '#99816b', fontSize: '11px', cursor: 'pointer', padding: '0px' }} title={`Regenerate ${label.toLowerCase()}`}>
                                                                <i className="fas fa-rotate"></i>
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <h6 style={{ marginTop: '20px' }}>Font Combos</h6>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
                                        {generatedFontCombos.map((combo, idx) => (
                                            <div key={idx} onClick={() => { setFontCombo(combo); setIsCustomFont(false); }} style={{ border: fontCombo.heading === combo.heading ? '2px solid #cc445e' : '1px solid #e5ded7', borderRadius: '8px', padding: '12px', cursor: 'pointer' }}>
                                                <div style={{ fontFamily: `'${combo.heading}', serif`, fontSize: '18px' }}>{combo.heading}</div>
                                                <div style={{ fontFamily: `'${combo.subheading}', sans-serif`, fontSize: '12px', color: '#777' }}>{combo.subheading}</div>
                                                <div style={{ fontFamily: `'${combo.body}', sans-serif`, fontSize: '11px', color: '#777' }}>{combo.body}</div>
                                                <p style={{ fontFamily: `'${combo.body}', sans-serif`, fontSize: '10px', color: '#999', margin: '6px 0 0' }}>
                                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    <h6 style={{ marginTop: '20px' }}>Template Preview</h6>
                                    <div style={{ border: '1px solid #e5ded7', borderRadius: '8px', overflow: 'hidden' }}>
                                        <div style={{ backgroundColor: colors.background, padding: '24px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                                <span style={{ ...previewHeadingStyle, fontSize: '22px' }}>{formData.header_title || 'Your Club Name'}</span>
                                                <button type="button" style={{ background: colors.accent, color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 16px', fontFamily: `'${fontCombo.body}', sans-serif` }}>
                                                    Join Now
                                                </button>
                                            </div>
                                            <p style={{ ...previewBodyStyle, fontSize: '13px' }}>
                                                {formData.header_description || 'A friendly community of photographers sharing their passion, running competitions, and celebrating great images together.'}
                                            </p>
                                            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                                                {['News', 'Events', 'Galleries'].map((label) => (
                                                    <span key={label} style={{ backgroundColor: colors.secondary, color: colors.text, borderRadius: '20px', padding: '6px 14px', fontSize: '12px', fontFamily: `'${fontCombo.body}', sans-serif` }}>{label}</span>
                                                ))}
                                            </div>
                                            <div style={{ backgroundColor: colors.primary, borderRadius: '8px', padding: '16px', marginTop: '20px', color: '#fff' }}>
                                                <div style={{ ...previewHeadingStyle, color: '#fff', fontSize: '16px' }}>Featured Competition</div>
                                                <div style={{ ...previewBodyStyle, color: '#fff', fontSize: '12px', opacity: '0.9' }}>Open Competition &middot; closes in 5 days</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="divider3"></div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5>Header Customization</h5>
                                    <label htmlFor="header_title">Title</label>
                                    <input type="text" id="header_title" name="header_title" className="form-control" value={formData.header_title} onChange={handleChange} />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <h5>Footer Customization</h5>
                                    <label htmlFor="footer_title">Title</label>
                                    <input type="text" id="footer_title" name="footer_title" className="form-control" value={formData.footer_title} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="divider3"></div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="header_description">Description</label>
                                    <textarea id="header_description" name="header_description" className="form-control" value={formData.header_description} onChange={handleChange}></textarea>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="footer_description">Description</label>
                                    <textarea id="footer_description" name="footer_description" className="form-control" value={formData.footer_description} onChange={handleChange}></textarea>
                                </div>
                            </div>
                            <div className="divider3"></div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="logos"> Logo </label>
                                    <input type="file" id="logos" className="form-control" accept="image/*" onChange={(e) => setLogos(e.target.files?.[0] || null)} />
                                    {existingImages.logos_url && !logos && (
                                        <img src={existingImages.logos_url} alt="Current logos" className="mt-2 rounded" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                                    )}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="banner"> Club Banner and Cover Image </label>
                                    <input type="file" id="banner" className="form-control" accept="image/*" onChange={(e) => setBanner(e.target.files?.[0] || null)} />
                                    {existingImages.banner_url && !banner && (
                                        <img src={existingImages.banner_url} alt="Current banner" className="mt-2 rounded" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                                    )}
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="favicon"> Favicon </label>
                                    <input type="file" id="favicon" className="form-control" accept="image/*" onChange={(e) => setFavicon(e.target.files?.[0] || null)} />
                                    {existingImages.favicon_url && !favicon && (
                                        <img src={existingImages.favicon_url} alt="Current favicon" className="mt-2 rounded" style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
                                    )}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="gallery_upload"> Uploaded Images </label>
                                    <input type="file" id="gallery_upload" className="form-control" accept="image/*" multiple onChange={(e) => setNewGalleryFiles(Array.from(e.target.files || []))} />
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
                                        {galleryImages.map((img) => (
                                            <div key={img.id} style={{ position: 'relative', width: '56px', height: '56px' }}>
                                                <img src={img.url} alt="" style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '6 px' }} />
                                            </div>
                                        ))}
                                        {newGalleryFiles.length > 0 && (
                                            <small className="text-muted d-block" style={{ width: '100%' }}>{newGalleryFiles.length} new file(s) will upload on Save</small>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <h5 className="role" style={{ fontFamily: 'Inter', fontWeight: '400', fontSize: '32px', lineHeight: '100%', letterSpacing: '0%' }}>Membership Settings</h5>
                            <p style={{ fontFamily: 'Inter', fontWeight: '400', fontSize: '22.88px', lineHeight: '100%', letterSpacing: '0%', color: '#4C4036;' }}>Let us know how do you want your members to interact.</p>
                            <br /><br />
                            <div className="row">
                                <div className="col-md-6">
                                    <label htmlFor="registration">Registration & Access Control</label>
                                    <div className="row mb-3">
                                        {[
                                            'Open',
                                            'Invite Only',
                                            'Manual Approval'
                                        ].map(status => (
                                            <div className="col-md-4 mb-2" key={status}>
                                                <div className="premium-radio">
                                                    <input type="radio" id={`registration-${status}`} name="registration" value={status} checked={formData.registration === status} onChange={handleChange} />
                                                    <label htmlFor={`registration-${status}`}>
                                                        <div className="premium-radio-circle"></div>
                                                        <div className="premium-radio-content">
                                                            <div className="premium-radio-title">
                                                                {status}
                                                            </div>
                                                        </div>
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="directory_visibility">Members Directory Public Visibility</label>
                                    <div className="row mb-3">
                                        {[
                                            'Visible',
                                            'Club Only',
                                        ].map(status => (
                                            <div className="col-md-6 mb-2" key={status}>
                                                <div className="premium-radio">
                                                    <input type="radio" id={`directory-${status}`} name="directory_visibility" value={status} checked={formData.directory_visibility === status} onChange={handleChange} />
                                                    <label htmlFor={`directory-${status}`}>
                                                        <div className="premium-radio-circle"></div>
                                                        <div className="premium-radio-content">
                                                            <div className="premium-radio-title">
                                                                {status}
                                                            </div>
                                                        </div>
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="divider3"></div>
                            <div className="row">
                                <div className="col-md-6">
                                    <label htmlFor="comments">Comments</label>
                                    <div className="row mb-3">
                                        {[
                                            'Enable',
                                            'Disable',
                                        ].map(status => (
                                            <div className="col-md-6 mb-2" key={status}>
                                                <div className="premium-radio">
                                                    <input type="radio" id={`comments-${status}`} name="comments" value={status} checked={formData.comments === status} onChange={handleChange} />
                                                    <label htmlFor={`comments-${status}`}>
                                                        <div className="premium-radio-circle"></div>
                                                        <div className="premium-radio-content">
                                                            <div className="premium-radio-title">
                                                                {status}
                                                            </div>
                                                        </div>
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="likes">Likes</label>
                                    <div className="row mb-3">
                                        {[
                                            'Enable',
                                            'Disable',
                                        ].map(status => (
                                            <div className="col-md-6 mb-2" key={status}>
                                                <div className="premium-radio">
                                                    <input type="radio" id={`likes-${status}`} name="likes" value={status} checked={formData.likes === status} onChange={handleChange} />
                                                    <label htmlFor={`likes-${status}`}>
                                                        <div className="premium-radio-circle"></div>
                                                        <div className="premium-radio-content">
                                                            <div className="premium-radio-title">
                                                                {status}
                                                            </div>
                                                        </div>
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <h5 className="role" style={{ fontFamily: "Inter", fontWeight: '400', fontSize: "32px", lineHeight: "100%", letterSpacing: "0%" }}>Content Management</h5>
                            <p style={{ fontFamily: "Inter", fontWeight: '400', fontSize: "22.88px", lineHeight: "100%", letterSpacing: "0%", color: "#4C4036" }}>How do you want your club website to shape up.</p>
                            <br /><br />
                            <label htmlFor="website"> Website Sections </label>
                            <div className="row">
                                {ALL_SECTIONS.map((section) => (
                                    <div className="col-md-3" key={section}>
                                        <div className="form-control">
                                            <input type="checkbox" value={section} checked={formData.sections.includes(section)} onChange={() => toggleSection(section)} /> <span>{section}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="divider3"></div>
                            <div className="row">
                                <div className="col-md-6">
                                    <label htmlFor="homepage">Homepage Content Blocks</label>
                                    <div className="row mb-3">
                                        {[
                                            'All',
                                            'Fewer',
                                            'Fewest'
                                        ].map(status => (
                                            <div className="col-md-4 mb-2" key={status}>
                                                <div className="premium-radio">
                                                    <input type="radio" id={`homepage-${status}`} name="homepage" value={status} checked={formData.homepage === status} onChange={handleChange} />
                                                    <label htmlFor={`homepage-${status}`}>
                                                        <div className="premium-radio-circle"></div>
                                                        <div className="premium-radio-content">
                                                            <div className="premium-radio-title">
                                                                {status}
                                                            </div>
                                                        </div>
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="reminder">Reminders</label>
                                    <div className="row mb-3">
                                        {[
                                            'All',
                                            'Some',
                                            'None'
                                        ].map(status => (
                                            <div className="col-md-4 mb-2" key={status}>
                                                <div className="premium-radio">
                                                    <input type="radio" id={`reminder-${status}`} name="reminder" value={status} checked={formData.reminder === status} onChange={handleChange} />
                                                    <label htmlFor={`reminder-${status}`}>
                                                        <div className="premium-radio-circle"></div>
                                                        <div className="premium-radio-content">
                                                            <div className="premium-radio-title">
                                                                {status}
                                                            </div>
                                                        </div>
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="divider3"></div>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="email" className="form-label">Email</label>
                                            <input type="email" id="email" name="email" className="form-control" value={formData.email} onChange={handleChange} />
                                        </div>
                                        <div className="col-md-6">
                                            <label htmlFor="phone" className="form-label">Phone</label>
                                            <input type="tel" id="phone" name="phone" className="form-control" value={formData.phone} onChange={handleChange} />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="address" className="form-label">Address</label>
                                    <input type="text" id="address" name="address" className="form-control" value={formData.address} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="divider3"></div>
                            <label htmlFor="social">Social Media Links</label>
                            <div className="row align-items-center mb-3">
                                <div className="col-auto">
                                    <input type="checkbox" id="facebook_enabled" name="facebook_enabled" checked={formData.facebook_enabled} onChange={handleChange} disabled={locked.facebook} />
                                </div>
                                <div className="col">
                                    <label htmlFor="facebook_url" className="form-label">Facebook</label>
                                    <input type="text" id="facebook_url" name="facebook_url" className="form-control" placeholder="Facebook link..." value={formData.facebook_url} onChange={handleChange} readOnly={locked.facebook} disabled={locked.facebook} />
                                </div>
                            </div>
                            <div className="row align-items-center mb-3">
                                <div className="col-auto">
                                    <input type="checkbox" id="instagram_enabled" name="instagram_enabled" checked={formData.instagram_enabled} onChange={handleChange} disabled={locked.instagram} />
                                </div>
                                <div className="col">
                                    <label htmlFor="instagram_url" className="form-label">Instagram</label>
                                    <input type="text" id="instagram_url" name="instagram_url" className="form-control" placeholder="Instagram link..." value={formData.instagram_url} onChange={handleChange} readOnly={locked.instagram} disabled={locked.instagram} />
                                </div>
                            </div>
                            <div className="row align-items-center mb-3">
                                <div className="col-auto">
                                    <input type="checkbox" id="flickr_enabled" name="flickr_enabled" checked={formData.flickr_enabled} onChange={handleChange} disabled={locked.flickr} />
                                </div>
                                <div className="col">
                                    <label htmlFor="flickr_url" className="form-label">Flickr</label>
                                    <input type="text" id="flickr_url" name="flickr_url" className="form-control" placeholder="Flickr link..." value={formData.flickr_url} onChange={handleChange} readOnly={locked.flickr} disabled={locked.flickr} />
                                </div>
                            </div>

                            <h5 className="role" style={{ fontFamily: 'Inter', fontWeight: '400', fontSize: '32px', lineHeight: '100%', letterSpacing: '0%' }}>Privacy Settings</h5>
                            <p style={{ fontFamily: 'Inter', fontWeight: '400', fontSize: '22.88px', lineHeight: '100%', letterSpacing: '0%', color: '#4C4036' }}>Decide how cookies, data and reports are handled in your club.</p>
                            <br /><br />
                            <label htmlFor="privacy_policy_url"> GDPR & Privacy Policy Management </label>
                            <input type="text" id="privacy_policy_url" name="privacy_policy_url" className="form-control" value={formData.privacy_policy_url} onChange={handleChange} />
                            <div className="divider3"></div>
                            <h5>User Consent Settings</h5>
                            <div className="row">
                                <div className="col-md-6">
                                    <input type="checkbox" id="cookies_enabled" name="cookies_enabled" checked={formData.cookies_enabled} onChange={handleChange} className="icheck-cookies" />&nbsp;
                                    <span></span> Cookies
                                    <textarea name="cookies_notes" className="form-control" value={formData.cookies_notes} onChange={handleChange}></textarea>
                                </div>
                                <div className="col-md-6">
                                    <input type="checkbox" id="data_collection_enabled" name="data_collection_enabled" checked={formData.data_collection_enabled} onChange={handleChange} className="icheck-data_collection_preferences" />&nbsp;
                                    <span></span> Data Collection Preferences
                                    <textarea name="data_collection_notes" className="form-control" value={formData.data_collection_notes} onChange={handleChange}></textarea>
                                </div>
                            </div>
                            <div className="divider3"></div>
                            <h5>Content Moderation & Reporting</h5>
                            <input type="checkbox" id="allow_reporting" name="allow_reporting" checked={formData.allow_reporting} onChange={handleChange} className="icheck-allow_reporting" /> &nbsp;
                            <span></span> Allow Reporting
                            <textarea name="reporting_notes" className="form-control" value={formData.reporting_notes} onChange={handleChange}></textarea>
                            <div style={{ display: "flex", gap: "10px", marginTop: "30px" }}>
                                <button type="button" className="btn" id="e-view" onClick={() => navigate(-1)}>Back</button>
                                <button type="button" className="btn" id="edit" disabled={isSaving} onClick={handleSave}>{isSaving ? "Saving..." : saved ? "Saved!" : "Save"}</button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

export default ClubSettingsStyle;
