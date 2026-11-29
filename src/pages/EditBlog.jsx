import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useAuth } from "../hooks/useAuth";

function EditBlog() {

    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const { user } = useAuth();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");


    useEffect(() => {
        if (!user) return;

        let ignore = false;

        async function fetchBlog() {
            try {
                const blogRef = doc(db, "blogs", id);
                const blogSnapshot = await getDoc(blogRef);

                if (blogSnapshot.exists()) {
                    const blogData = blogSnapshot.data();

                    if (!ignore) {
                        setTitle(blogData.title);
                        setContent(blogData.content);
                    }
                }

            } catch (error) {
                console.log("Error fetching blog:", error.message);
            }
        }

        fetchBlog();

        return () => {
            ignore = true;
        };

    }, [id, user]);

    async function handleUpdate(e) {
        e.preventDefault();
        setMessage("");
        setErrorMessage("");

        try {
            const blogRef = doc(db, "blogs", id);

            await updateDoc(blogRef, {
                title: title,
                content: content,
                updatedAt: serverTimestamp()
            });
            setMessage("Blog updated successfully!");
            console.log("Blog updated successfully!");
            navigate("/blogs");

        } catch (error) {
            console.log("Error updating blog:", error.message);
            setErrorMessage(error.message);
        }
    }
        
    return (
        <div>
            <h2>Edit Blog</h2>

            {message && <p>{message}</p>}

            {errorMessage && <p>{errorMessage}</p>}

            <form onSubmit={handleUpdate}>
                <input
                    type="text"
                    placeholder="Enter blog title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Enter blog content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <button type="submit">
                    Update Blog
                </button>
            </form>
        </div>
    );
}

export default EditBlog;