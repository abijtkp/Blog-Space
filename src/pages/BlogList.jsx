import { db } from "../firebase/firebase";
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, query, where, deleteDoc, doc } from "firebase/firestore";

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
                const blogsQuery = query(
                    collection(db, "blogs"),
                    where("authorId", "==", user.uid)
                );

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
        <div>
            <h2>Blog Listing</h2>

            {message && <p>{message}</p>}

            {errorMessage && <p>{errorMessage}</p>}

            {blogs.length === 0 ? (
                <p>You haven't published any blogs yet.</p>
            ) : (
                blogs.map((blog) => (
                    <div key={blog.id}>
                        <h3>{blog.title}</h3>
                        <p>{blog.content}</p>

                        <button onClick={() => navigate(`/edit-blog/${blog.id}`)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(blog.id)}>
                            Delete
                        </button>
                    </div>
                ))
            )}

        </div>
    );
}

export default BlogList;