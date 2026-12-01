import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate, Link } from "react-router-dom";

import {
    validateEmail,
    validatePassword
} from "../utils/Validations";

function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    async function handleRegister(e) {
        e.preventDefault();
        setErrorMessage("");

        if (isSubmitting) return;

        const emailError = validateEmail(email);

        if (emailError) {
            setErrorMessage(emailError);
            return;
        }

        const passwordError = validatePassword(password);

        if (passwordError) {
            setErrorMessage(passwordError);
            return;
        }

        setIsSubmitting(true);

        try {
            await createUserWithEmailAndPassword(auth, email.trim(), password);
            navigate("/home");
        } catch (error) {
            setErrorMessage(error.message);
            console.log("Registration error:", error.message);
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

                <h1>Create Account</h1>

                <p className="auth-subtitle">
                    Sign up to start sharing your ideas.
                </p>

                {errorMessage && (
                    <p className="error-message">{errorMessage}</p>
                )}

                <form onSubmit={handleRegister} className="auth-form">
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

                        <div className="password-wrapper">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="primary-btn auth-btn"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Creating Account..." : "Register"}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;