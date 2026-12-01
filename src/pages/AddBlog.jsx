import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

function AddBlog() {

    const { user } = useAuth();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setMessage("");
        setErrorMessage("");

        if (isSubmitting) return;

        setIsSubmitting(true);

        try {
            await addDoc(collection(db, "blogs"), {
                title: title,
                content: content,
                authorId: user.uid,
                authorEmail: user.email,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });

            setTitle("");
            setContent("");
            setMessage("Blog published successfully!");
            navigate("/blogs");
            console.log("Blog published successfully!");

        } catch (error) {
            setErrorMessage(error.message);
            console.log("Error publishing blog:", error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="add-blog-container">

            <div className="add-blog-header">
                <h1>Create a New Blog</h1>
                <p>Share your thoughts and ideas with the world.</p>
            </div>

            <div className="add-blog-card">

                {message && (
                    <p className="success-message">{message}</p>
                )}

                {errorMessage && (
                    <p className="error-message">{errorMessage}</p>
                )}

                <form onSubmit={handleSubmit} className="add-blog-form">

                    <div className="form-group">
                        <label htmlFor="blog-title">Blog Title</label>

                        <input
                            id="blog-title"
                            type="text"
                            placeholder="Enter an interesting title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="blog-content">Blog Content</label>

                        <textarea
                            id="blog-content"
                            placeholder="Start writing your blog..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                            rows={10}
                        />
                    </div>

                    <button
                        type="submit"
                        className="primary-btn publish-btn"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Publishing..." : "Publish Blog"}
                    </button>

                </form>
            </div>

        </div>
    );
}

export default AddBlog;