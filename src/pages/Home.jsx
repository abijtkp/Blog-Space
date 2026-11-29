import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { db } from "../firebase/firebase";


function Home() {

    const { user } = useAuth();
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        if (!user) return;

        let ignore = false;

        async function fetchBlogs() {
            try {
                const blogsQuery = query(
                    collection(db, "blogs"),
                    where("authorId", "==", user.uid),
                    orderBy("createdAt", "desc")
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
                console.log("Error fetching dashboard blogs:", error.message);
            }
        }

        fetchBlogs();

        return () => {
            ignore = true;
        };

    }, [user]);

    return (
        <div className="home-container">

            <section className="welcome-section">
                <h1>Welcome back!</h1>
                <p>{user?.email}</p>
                <p>Share your thoughts and ideas with the world.</p>

                <Link to="/add-blog">
                    Add New Blog
                </Link>
            </section>

            <p>Total Published Blogs: {blogs.length}</p>
            {blogs.length === 0 ? (
                <p>You haven't published any blogs yet.</p>
            ) : (
                blogs.slice(0, 3).map((blog) => (
                    <div key={blog.id}>
                        <Link to="/blogs">
                            <h3>{blog.title}</h3>
                        </Link>
                    </div>
                ))
            )}

        </div>
    );
}

export default Home;