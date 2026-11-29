import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();

    async function handleLogin(e) {
        e.preventDefault();
        setErrorMessage("");

        if (isSubmitting) return;

        setIsSubmitting(true);

        try {
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            navigate("/home");

        } catch (error) {
            setErrorMessage("Invalid email or password.");
            console.log("Login error:", error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="auth-container">

            <div className="auth-card">

                <Link to="/login" className="auth-brand">
                    BlogSpace
                </Link>

                <h1>Welcome Back!</h1>
                <p className="auth-subtitle">
                    Sign in to continue to your account.
                </p>

                {errorMessage && (
                    <p className="error-message">{errorMessage}</p>
                )}

                <form onSubmit={handleLogin} className="auth-form">

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="primary-btn auth-btn"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Signing in..." : "Login"}
                    </button>

                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/register">Create Account</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;