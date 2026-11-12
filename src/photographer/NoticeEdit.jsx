import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import HeaderRoute from "../Club_Admin/HeaderRoute";
import NavigationRoute from "../Club_Admin/NavigationRoute";
import Loader from "../extra/LoaderAll";
import Calendar from "../extra/CalendarRyton";
import apiClient from '../api/axios';
const initialFormData = {
    title: '',
    notice_type_id: '',
    description: '',
    featured_image_url: '',
    featured_image: null,
    location: '',
    link_page_url: '',
    tags: [],
    images: [],
    documents: [],
    status: 'draft',
    poll: 'none',
    urgency_importance: 'general',
    comment_allowed: 'none',
    created_at: '',
};
function NoticeEdit() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState(initialFormData);
    const [noticeData, setNoticeData] = useState([]);
    const [noticeExtra, setNoticeExtra] = useState({});
    const [tagInput, setTagInput] = useState('');
    const [images, setImages] = useState([]);
    const [documents, setDocuments] = useState([]);
    const [, setExistingImages] = useState([]);
    const [, setExistingDocuments] = useState([]);
    const [noticeTypes] = useState([]);
    const formatDateTimeForInput = (date) => {
        if (!date) return '';
        const d = new Date(date);
        if (Number.isNaN(d.getTime())) {
            return '';
        }
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    };
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };
    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            try {
                await Promise.all([loadPage(), getNoticeData(), getNoticeExtras()]);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, [id]);
    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });
    const formatTime = (datetimeStr) => {
        const date = new Date(datetimeStr);
        return date.toLocaleTimeString("en-US", {
            weekday: "short",
            hour: "2-digit",
            minute: "2-digit",
        });
    };
    const loadPage = async () => {
        try {
            if (isEditMode) {
                const response = await apiClient.get(`/Photographer/notices/${id}`);
                const notice = response.data?.data ||
                    response.data;
                console.log('Notice:', notice);
                setFormData({
                    ...initialFormData,
                    title: notice.title || '',
                    notice_type_id: notice.notice_type_id || '',
                    description: notice.description || '',
                    featured_image_url: notice.featured_image_url || '',
                    location: notice.location || '',
                    link_page_url: notice.link_page_url || '',
                    tags: Array.isArray(notice.tags)
                        ? notice.tags
                        : (notice.tags ? String(notice.tags).split(',').filter(Boolean) : []),
                    status: notice.status || 'draft',
                    poll: notice.poll || 'none',
                    urgency_importance: notice.urgency_importance || 'general',
                    comment_allowed: notice.comment_allowed || 'none',
                    created_at: formatDateTimeForInput(notice.created_at),
                });
                setExistingImages(Array.isArray(notice.images) ? notice.images : []);
                setExistingDocuments(Array.isArray(notice.documents) ? notice.documents : []);
            } else {
                setFormData(initialFormData);
                setImages([]);
                setDocuments([]);
                setExistingImages([]);
                setExistingDocuments([]);
            }
        } catch (error) {
            console.error(
                'Error loading notice:',
                error
            );
            if (isEditMode) {
                alert('Unable to load notice.');
            }
        }
    };
    async function getNoticeData() {
        try {
            const response = await apiClient.get('/Photographer/notices');
            setNoticeData(Array.isArray(response.data?.data) ? response.data.data : []);
        } catch (error) {
            console.error('Error loading member notices:', error);
            setNoticeData([]);
        }
    };
    async function getNoticeExtras() {
        try {
            const response = await apiClient.get('/Photographer/notice-extras');
            setNoticeExtra(response.data?.data || {});
        } catch (error) {
            console.error('Error loading notice extras:', error);
        }
    };
    const submitForm = async (e) => {
        e.preventDefault();
        if (isSaving) return;
        setIsSaving(true);
        try {
            const payload = new FormData();
            payload.append('title', formData.title);
            if (formData.notice_type_id) payload.append('notice_type_id', formData.notice_type_id);
            payload.append('description', formData.description);
            payload.append('location', formData.location);
            payload.append('link_page_url', formData.link_page_url);
            payload.append('status', formData.status);
            payload.append('poll', formData.poll);
            payload.append('urgency_importance', formData.urgency_importance);
            payload.append('comment_allowed', formData.comment_allowed);
            formData.tags.forEach((tag, index) => { payload.append(`tags[${index}]`, tag); });
            if (formData.featured_image) {
                payload.append(
                    'featured_image',
                    formData.featured_image
                );
            }
            images.forEach((image, index) => {
                payload.append(
                    `images[${index}]`,
                    image
                );
            });
            documents.forEach((document, index) => {
                payload.append(
                    `documents[${index}]`,
                    document
                );
            });
            if (isEditMode) {
                payload.append('_method', 'PUT');
                await apiClient.post(`/Photographer/notices/${id}`, payload);
                alert('Notice updated successfully!');
            } else {
                await apiClient.post('/Photographer/notices', payload);
                alert('Notice created successfully!');
            }
            navigate('/post');
        } catch (error) {
            console.error('Error saving notice:', error);
            console.error('Validation errors:', error.response?.data);
            alert(error.response?.data?.message || 'Unable to save notice.');
        } finally {
            setIsSaving(false);
        }
    };
    const handleTagKeyDown = (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const newTag = tagInput.trim();
        if (!newTag) return;
        if (formData.tags.includes(newTag)) {
            setTagInput('');
            return;
        }
        setFormData(prev => ({
            ...prev,
            tags: [...prev.tags, newTag]
        }));
        setTagInput('');
    };
    const removeTag = (tag) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter(item => item !== tag)
        }));
    };
    const handleImageUpload = (e) => {
        const files = Array.from(
            e.target.files || []
        );
        const availableSlots = Math.max(4 - images.length, 0);
        setImages(prev => [
            ...prev,
            ...files.slice(0, availableSlots)
        ]);
        e.target.value = '';
    };
    const removeImage = (index) => {
        setImages(prev =>
            prev.filter((_, i) => i !== index)
        );
    };
    return (
        <>
            <div style={{ backgroundColor: 'white' }}>
                <Loader show={isLoading} />
                {!isLoading && (
                    <>
                        <NavigationRoute />
                        <HeaderRoute title="Notices" />
                        <div className="content">
                            <section>
                                <div className="container" style={{ maxWidth: '1820px' }}>
                                    <div className="dashboard-card" id="cl">
                                        <div className="profile-card">
                                            <div className="profile-left">
                                                <div className="profile-info">
                                                    <small className="greeting">
                                                        {isEditMode ? 'Edit Notice' : 'Add New Notice'}
                                                    </small>
                                                    <h2 className="name">
                                                        {formData.title || (isEditMode ? 'Edit Notice' : 'New Notice')}
                                                    </h2>
                                                    <small className="role">
                                                        {isEditMode && formData.created_at ? formatDate(formData.created_at) : 'Create a new notice'}
                                                    </small>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card-section">
                                            <div className="stat-card">
                                                <small className="ca-details">Notices</small>
                                                <h3 className="number">{noticeExtra?.total_notices}</h3>
                                            </div>
                                            <div className="event-cards">
                                                <small className="ca-details">Last Notice</small>
                                                <div className="row">
                                                    <div className="col-md-5">
                                                        <h3 className="number">{noticeExtra?.last_notice_days_ago}</h3>
                                                    </div>
                                                    <div className="days col-md-7">
                                                        <span>days ago</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section>
                                <div className="container" style={{ maxWidth: '1820px', margin: '0 auto', padding: '0 15px' }}>
                                    <div className="row">
                                        <div className="col-md-8">
                                            <div id="news">
                                                <div className="news-list">
                                                    <div className="form-containers" style={{ background: '#FFFFFF', padding: '40px 80px', borderRadius: '15px' }}>
                                                        <form onSubmit={submitForm}>
                                                            <div className="row">
                                                                <div className="col-md-6">
                                                                    {formData.featured_image_url && <img src={formData.featured_image_url} alt="" style={{ width: '100%', borderRadius: '8px', objectFit: 'cover' }} />}
                                                                </div>
                                                                <div className="col-md-6">
                                                                    <label htmlFor="title"> Notice Title </label>
                                                                    <input type="text" name='title' id='title' className="form-control" value={formData.title} onChange={handleChange} required />
                                                                </div>

                                                            </div>
                                                            <div className="divider3"></div>
                                                            <div className="row">
                                                                <div className="col-md-12">
                                                                    <label htmlFor="description"> Notice Body </label>
                                                                    <textarea id="description" name="description" className="form-control" value={formData.description} onChange={handleChange} />
                                                                </div>
                                                            </div>
                                                            <div className="row">
                                                                <div className="col-md-12">
                                                                    <label htmlFor="notice_type_id"> Notice Type </label>
                                                                    <select id="notice_type_id" name="notice_type_id" className="form-control" value={formData.notice_type_id} onChange={handleChange}>
                                                                        <option value=""> - Select - </option>
                                                                        {noticeTypes.map((type) => (
                                                                            <option key={type.id} value={type.id}>{type.name}</option>
                                                                        ))}
                                                                    </select>
                                                                </div>
                                                            </div>
                                                            <div className="divider3"></div>
                                                            <div className="divider3"></div>

                                                            <div className="divider3"></div>
                                                            <div className="divider3"></div>


                                                            <div className="divider3"></div>
                                                            <div className="divider3"></div>
                                                            <h5>Settings</h5>
                                                            <div className="divider3"></div>
                                                            <label className="mb-3 d-block">
                                                                Notice Status
                                                            </label>
                                                            <div className="row">
                                                                <div className="col-md-6">
                                                                    <div className="row">
                                                                        {['active', 'draft', 'deleted'].map(status => (
                                                                            <div className="col-md-4 mb-3" key={status}>
                                                                                <div className="premium-radio">
                                                                                    <input type="radio" id={`status-${status}`} name="status" value={status} checked={formData.status === status} onChange={handleChange} />
                                                                                    <label htmlFor={`status-${status}`}>
                                                                                        <div className="premium-radio-circle" />
                                                                                        <div className="premium-radio-content">
                                                                                            <div className="premium-radio-title text-capitalize">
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
                                                                    <div className="row">
                                                                        {['scheduled', 'pending'].map(status => (
                                                                            <div className="col-md-6 mb-3" key={status}>
                                                                                <div className="premium-radio">
                                                                                    <input type="radio" id={`status-${status}`} name="status" value={status} checked={formData.status === status} onChange={handleChange} />
                                                                                    <label htmlFor={`status-${status}`}>
                                                                                        <div className="premium-radio-circle" />
                                                                                        <div className="premium-radio-content">
                                                                                            <div className="premium-radio-title text-capitalize">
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
                                                            <div className="container col-md-12 mb-3">
                                                                <label>
                                                                    Tags / Keywords
                                                                </label>
                                                                <div className="tag-dropdown">
                                                                    <div className="d-flex flex-wrap gap-2 mb-2">
                                                                        {formData.tags.map((tag) => (
                                                                            <div className="tag" key={tag}>
                                                                                {tag}
                                                                                <button type="button" onClick={() => removeTag(tag)}>
                                                                                    ×
                                                                                </button>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                    <input type="text" placeholder="Type tag and press Enter..." className="form-control" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={handleTagKeyDown} />
                                                                </div>
                                                            </div>
                                                            <div className="row">
                                                                <div className="col-md-12">
                                                                    <label htmlFor="notice_type_id"> Link to related page </label>
                                                                    <input type='link' placeholder='Enter Link' className='form-control' />
                                                                </div>
                                                            </div>

                                                            <div className="row">
                                                                <div className="col-md-6">
                                                                    <label htmlFor="image"> Image to be chosen </label>
                                                                    <input type="file" id="imageUpload" className="form-control" accept="image/*" multiple disabled={images.length >= 4} onChange={handleImageUpload} />
                                                                </div>
                                                            </div>
                                                            <div className="row">
                                                                <div className="col-md-6">
                                                                    <label htmlFor="upload"> Uploaded Images </label>
                                                                    <div className="row mt-2">
                                                                        <div className="col-md-12">
                                                                            <div id="imagePreview" className="d-flex gap-2 flex-wrap">
                                                                                {images.map((img, index) => (
                                                                                    <div key={index} className="position-relative border rounded p-1" style={{ width: '70px', height: '70px', background: '#f8f9fa' }}>
                                                                                        <img src={URL.createObjectURL(img)} alt={`Preview ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
                                                                                        <button type="button" className="btn btn-danger position-absolute top-0 end-0" onClick={() => removeImage(index)}>
                                                                                            ×
                                                                                        </button>
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="divider3"></div>
                                                            <div className="button-group">
                                                                <button type="button" className="btn me-2" id="e-view" onClick={() => navigate(-1)}>
                                                                    Back
                                                                </button>
                                                                <button type="submit" className="btn" id="edit" disabled={isSaving}>
                                                                    {isSaving ? 'Saving...' : isEditMode ? 'Update' : 'Save'}
                                                                </button>
                                                            </div>
                                                        </form>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <section>
                                                <div className="container" style={{ maxWidth: '1820px' }} id="e-right">
                                                    <div className="calendar-card" style={{ width: '100%' }}>
                                                        <Calendar />
                                                    </div>
                                                    <div id="news">
                                                        <div className="more-card d-flex flex-column" style={{ padding: '35px' }}>
                                                            <h5 className="head">Recent Comments on Notice</h5>
                                                            {noticeExtra?.recent_comments?.flatMap((notice) => notice.comments || [])?.slice(0, 5)?.map((comment) => (
                                                                <div className="event-list" key={comment.id}>
                                                                    <div className="event-item" style={{ marginBottom: '20px' }}>
                                                                        {comment.user?.profile_image_url ? (
                                                                            <img className="img-fluid event-img" src={comment.user.profile_image_url} onError={(e) => {
                                                                                e.currentTarget.style.display = 'none';
                                                                            }} />
                                                                        ) : (
                                                                            <div className="event-proimg fallback-probox d-flex justify-content-center align-items-center">
                                                                                <i className="fa-regular fa-user" style={{ fontSize: '24px', color: 'gray' }}></i>
                                                                            </div>
                                                                        )}
                                                                        <div className="event-details">
                                                                            <div className="event-info" style={{ display: 'flex', flexDirection: 'column' }}>
                                                                                <span className="text-secondary">{comment?.comment}</span>
                                                                            </div>
                                                                        </div>
                                                                        <div className="event-time" id="edate" style={{ width: '80%' }}>
                                                                            <small className="event-date galtext">{formatDate(comment?.created_at)}</small><br />
                                                                            <small className="event-time-details galtext">{formatTime(comment?.created_at)}</small>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                        <div className="more-card d-flex flex-column" style={{ padding: '35px' }}>
                                                            <h5 className="head">More Notices</h5>
                                                            {noticeData?.slice(0, 5)?.map((notice) => (
                                                                <div className="event-list" key={notice.id}>
                                                                    <div className="event-item" style={{ marginBottom: '20px' }}>
                                                                        {notice.featured_image_url ? (
                                                                            <img className="img-fluid event-img" src={notice.featured_image_url} onError={(e) => {
                                                                                e.currentTarget.style.display = 'none';
                                                                            }} />
                                                                        ) : (
                                                                            <div className="event-proimg fallback-probox d-flex justify-content-center align-items-center">
                                                                                <i className="fa-regular fa-user" style={{ fontSize: '24px', color: 'gray' }}></i>
                                                                            </div>
                                                                        )}
                                                                        <div className="event-details">
                                                                            <div className="event-info" style={{ display: 'flex', flexDirection: 'column' }}>
                                                                                <span className="text-secondary">{notice?.title}</span>
                                                                            </div>
                                                                        </div>
                                                                        <div className="event-time" id="edate" style={{ width: '80%' }}>
                                                                            <small className="event-date galtext">{formatDate(notice?.created_at)}</small><br />
                                                                            <small className="event-time-details galtext">{formatTime(notice?.created_at)}</small>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                            <div className="button-group mt-auto">
                                                                <button className="btn" id="e-view" onClick={() => navigate('/post')}>
                                                                    View All
                                                                </button>
                                                                <button className="btn" id="new" onClick={() => navigate('/notice')}>
                                                                    Add New
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </section>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <footer className="site-footer">
                                <div className="footer-content">
                                    <p className="memtext" id="fcopy">Copyright &copy; 2025 – rytonlocal </p>
                                    <p className="memtext">Powered by <a href="https://cameraclub.website" target="_blank">cameraclub.website</a></p>
                                </div>
                            </footer>
                        </div>
                    </>
                )
                }
            </div>
        </>
    );
}
export default NoticeEdit;
