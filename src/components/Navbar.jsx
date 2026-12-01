import { Link, NavLink } from "react-router-dom";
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
        <nav className="navbar">

            <Link to="/home" className="navbar-brand">
                BlogSpace
            </Link>

            <div className="navbar-links">
                <NavLink to="/home">Home</NavLink>
                <NavLink to="/blogs">Blogs</NavLink>
                <NavLink to="/add-blog">Create</NavLink>
            </div>

            <div className="navbar-actions">
                <span className="user-email">{user?.email}</span>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>

        </nav>
    );
}

export default Navbar;