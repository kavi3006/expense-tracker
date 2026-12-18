import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";

function Login() {
    const navigate = useNavigate();
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");

    const login = async (e) => {
        e.preventDefault();

        try {
            const payload = identifier.includes("@")
                ? { email: identifier, password }
                : { username: identifier, password };

            const res = await API.post("/auth/login", payload);

            sessionStorage.setItem("token", res.data.access_token);

            navigate("/dashboard");
        } catch (err) {
            alert("Login Failed: Incorrect username/email or password.");
        }
    };

    return (
        <form onSubmit={login}>
            <h2>Login</h2>

            <p>
                Don't have an account? <Link to="/register">Register</Link>
            </p>

            <input
                placeholder="Username or Email"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button>Login</button>
        </form>
    );
}

export default Login;
