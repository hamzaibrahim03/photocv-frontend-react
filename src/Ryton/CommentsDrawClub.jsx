import { useState, useEffect, useRef } from "react";
import apiClient from "../api/axios";
function CommentsDrawClub({ photo, onClose, maxHeight }) {
    const [newComment, setNewComment] = useState("");
    const [comments, setComments] = useState([]);
    const [exifOpen, setExifOpen] = useState(true);
    const [commentsOpen, setCommentsOpen] = useState(true);
    const [posting, setPosting] = useState(false);
    const [postError, setPostError] = useState("");
    const commentsRef = useRef(null);
    const exif = photo?.exif || {};
    const like = photo?.likes_count || 0;
    useEffect(() => {
        setComments(photo?.comments || []);
    }, [photo]);
    const postComment = async () => {
        if (!newComment.trim() || posting) return;
        try {
            setPosting(true);
            setPostError("");
            const response = await apiClient.post(
                `/photos/${photo.photo_id}/comments`,
                {
                    body: newComment,
                }
            );
            const comment = response.data?.data;
            if (!comment) throw new Error("Comment was not saved. Please try again.");
            setComments((prev) => [...prev, comment]);
            setNewComment("");
            setTimeout(() => {
                commentsRef.current?.scrollTo({
                    top: commentsRef.current.scrollHeight,
                    behavior: "smooth",
                });
            }, 100);
        } catch (err) {
            console.error("Error posting comment:", err);
            setPostError(
                err.response?.data?.message || err.message || "Failed to post comment. Please try again."
            );
        } finally {
            setPosting(false);
        }
    };
    const time = (date) =>
        date ? new Date(date).toLocaleDateString() : "";
    return (
        <div className="drawer-overlay">
            <div className="drawer" style={maxHeight ? { height: `${maxHeight}px` } : undefined}>
                <div className="top">
                    <button className="drawer-close" onClick={onClose} aria-label="Close"><i className="fa-solid fa-xmark"></i></button>
                </div>
                <div className="block">
                    <div className="block-head" onClick={() => setExifOpen(!exifOpen)}>
                        <span>EXIF Details</span>
                        <span className="chev"><i className={`fa-solid ${exifOpen ? "fa-chevron-up" : "fa-chevron-down"}`}></i></span>
                    </div>
                    {exifOpen && (
                        <div className="exif-grid">
                            <div className="exif-item">
                                <label><i className="fa-solid fa-camera"></i>Camera</label>
                                <span>{exif.camera_model}</span>
                            </div>
                            <div className="exif-item">
                                <label><i className="fa-solid fa-arrows-left-right"></i>Focal Length</label>
                                <span>{exif.focal_length}</span>
                            </div>
                            <div className="exif-item">
                                <label><i className="fa-solid fa-circle-dot"></i>Lens</label>
                                <span>{exif.lens}</span>
                            </div>
                            <div className="exif-item">
                                <label><i className="fa-solid fa-circle-notch"></i>Aperture</label>
                                <span>{exif.aperture}</span>
                            </div>
                            <div className="exif-item">
                                <label><i className="fa-solid fa-stopwatch"></i>Shutter Speed</label>
                                <span>{exif.shutter_speed}</span>
                            </div>
                            <div className="exif-item">
                                <label><i className="fa-solid fa-gauge-high"></i>ISO</label>
                                <span>{exif.iso}</span>
                            </div>
                        </div>
                    )}
                </div>
                <div className="block comments-block">
                    <div className="block-head" onClick={() => setCommentsOpen(!commentsOpen)}>
                        <span>Comments</span>
                        <span className="chev"><i className={`fa-solid ${commentsOpen ? "fa-chevron-up" : "fa-chevron-down"}`}></i></span>
                    </div>
                    {commentsOpen && (
                        <>
                            <div className="comments" ref={commentsRef}>
                                {comments.length > 0 ? (
                                    comments.map((c) => (
                                        <div className="comment" key={c.id}>
                                            <div className="comment-head">
                                                <strong>{c.posted_by || "User"}</strong>
                                                <small>{time(c.posted_at)}</small>
                                            </div>
                                            <p>{c.comment}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="empty">
                                        No comments yet
                                    </p>
                                )}
                            </div>
                            {postError ? <p className="empty" style={{ color: "#c0392b" }}>{postError}</p> : null}
                            <div className="input-bar">
                                <input type="text" value={newComment} placeholder="Add a comment..." onChange={(e) => setNewComment(e.target.value)} onKeyDown={(e) => e.key === "Enter" && postComment()} />
                                <button onClick={postComment} disabled={posting} aria-label="Send comment">{posting ? "..." : <i className="fa-solid fa-paper-plane"></i>}</button>
                            </div>
                        </>
                    )}
                    <div className="comment-stats">
                        <div className="stat">
                            <span className="icon heart"><i className="fa-solid fa-heart"></i></span>
                            <span className="count">{like}</span>
                        </div>
                        <div className="stat">
                            <span className="icon comment"><i className="fa-solid fa-comment"></i></span>
                            <span className="count">{comments.length}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default CommentsDrawClub;
