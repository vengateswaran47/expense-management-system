import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../../services/auth.service";
import {
    saveToken,
    saveUser,
} from "../../utils/auth";

import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        setLoading(true);

        try {

            const response = await login({
                email,
                password,
            });

            saveToken(response.data.token);

            saveUser(response.data.user);

            const role = response.data.user.role;

            switch (role) {

                case "Admin":

                    navigate("/admin");

                    break;

                case "Manager":

                    navigate("/manager");

                    break;

                case "Finance":

                    navigate("/finance");

                    break;

                default:

                    navigate("/");

            }

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Invalid email or password"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-container">

            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <div>

                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />

                </div>

                <div>

                    <label>Password</label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />

                </div>

                {
                    error && (
                        <p className="error">
                            {error}
                        </p>
                    )
                }

                <button
                    type="submit"
                    disabled={loading}
                >
                    {
                        loading
                            ? "Logging in..."
                            : "Login"
                    }
                </button>

            </form>

        </div>

    );

}

export default Login;