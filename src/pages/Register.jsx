import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useState } from "react";

function Register() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleRegister(e) {
        e.preventDefault();

        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            console.log("Registration successful:", userCredential.user);

        } catch (error) {
            console.log("Registration error:", error.message);
        }
    }

    return (
        <div>
            <h2>Register</h2>

            <form onSubmit={handleRegister}>
                <input 
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
                />

                <input 
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
                />

                <button type="submit">
                    Register
                </button>
            </form>
        </div>
    );
}

export default Register;