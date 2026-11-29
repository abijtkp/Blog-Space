import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useAuth } from "../hooks/useAuth";

function Navbar() {

    const { user } = useAuth();

    async function handleLogout() {
        try {
            await signOut(auth);
        } catch (error) {
            console.log("Logout error:", error.message);
        }
    }

    return (
        <nav>
            <h2>BlogSpace</h2>

            <div>
                <Link to="/home">Home</Link>
                <Link to="/blogs">Blogs</Link>
                <Link to="/add-blog">Create Blog</Link>
            </div>

            <div>
                <span>{user?.email}</span>
                <button onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;