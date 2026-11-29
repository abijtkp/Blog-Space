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
        <div>
            <h2>Add New Blog</h2>

            {message && <p>{message}</p>}

            {errorMessage && <p>{errorMessage}</p>}

            <form onSubmit={handleSubmit}>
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

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Publishing..." : "Publish Blog"}
                </button>
            </form>
        </div>
    );
}

export default AddBlog;