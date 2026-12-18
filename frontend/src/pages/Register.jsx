import { Link } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const register = async (e) => {
        e.preventDefault();

        try {
            await API.post("/auth/register", {
                username: name,
                email,
                password,
            });

            alert("Registered Successfully");
        } catch (error) {
            const message =
                error.response?.data?.detail || error.message || "Registration Failed";
            alert(`Registration Failed: ${message}`);
        }
    };

    return (
        <form onSubmit={register}>
            <h2>Register</h2>
            
            <p>
                Already have an account? <Link to="/">Login</Link>
            </p>

            <input
                placeholder="username"
                onChange={(e) => setName(e.target.value)}
            />

            <input
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button>Register</button>
        </form>
    );
}

export default Register;
