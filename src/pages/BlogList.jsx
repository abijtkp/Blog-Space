import { db } from "../firebase/firebase";
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

function BlogList() {

    const [blogs, setBlogs] = useState([]);
    const { user } = useAuth();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        if (!user) return;

        let ignore = false;

        async function fetchBlogs() {
            try {
                const blogsQuery = collection(db, "blogs");

                const querySnapshot = await getDocs(blogsQuery);

                const blogsData = querySnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data()
                }));

                if (!ignore) {
                    setBlogs(blogsData);
                }

            } catch (error) {
                console.log("Error fetching blogs:", error.message);
            }
        }

        fetchBlogs();

        return () => {
            ignore = true;
        };

    }, [user]);

    async function handleDelete(blogId) {

        const confirmed = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmed) return;
        setMessage("");
        setErrorMessage("");

        try {
            await deleteDoc(doc(db, "blogs", blogId));
            setMessage("Blog deleted successfully!");
            setBlogs(blogs.filter((blog) => blog.id !== blogId));

            console.log("Blog deleted successfully!");

        } catch (error) {
            setErrorMessage(error.message);
            console.log("Error deleting blog:", error.message);
        }
    }


    return (
        <div className="blog-list-container">

            <div className="blog-list-header">
                <h1>Explore Blogs</h1>
                <p>Discover posts shared by our community</p>
            </div>

            {message && (
                <p className="success-message">{message}</p>
            )}

            {errorMessage && (
                <p className="error-message">{errorMessage}</p>
            )}

            {blogs.length === 0 ? (
                <div className="empty-state">
                    <h2>No blogs yet</h2>
                    <p>You haven't published any blogs yet.</p>

                    <button
                        className="primary-btn"
                        onClick={() => navigate("/add-blog")}
                    >
                        + Create New Blog
                    </button>
                </div>
            ) : (
                <div className="blog-list-grid">
                    {blogs.map((blog) => (
                        <div className="blog-list-card" key={blog.id}>

                            <h2>{blog.title}</h2>
                            <p>{blog.content}</p>

                            <div className="blog-author">
                                <p>
                                    Posted by: {blog.authorEmail || "Unknown author"}
                                </p>
                            </div>

                            {blog.authorId === user.uid && (
                                <div className="blog-card-actions">

                                    <button
                                        className="edit-btn"
                                        onClick={() => navigate(`/edit-blog/${blog.id}`)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(blog.id)}
                                    >
                                        Delete
                                    </button>

                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}

export default BlogList;