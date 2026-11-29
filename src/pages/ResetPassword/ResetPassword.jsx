import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { resetPassword } from "../../utils/Auth_Client";
import useUserStore from "../../store/userStore";
import toast from "react-hot-toast";
import "./ResetPassword.css";

const ResetPassword = () => {

    const [password, setPassword] =
        useState("");

    const [confirmPassword,
        setConfirmPassword] =
        useState("");

    const [token, setToken] = useState(() =>
        new URLSearchParams(window.location.hash.slice(1)).get("token")
    );
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (window.location.hash) {
            window.history.replaceState(window.history.state, "", window.location.pathname);
        }
    }, []);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (
            password !== confirmPassword
        ) {

            toast.error(
                "Passwords do not match"
            );

            return;
        }

        if (!token || loading) return;
        setLoading(true);
        const result = await resetPassword(token, password);
        setLoading(false);
        if (result.success) {
            useUserStore.getState().clearUser();
            toast.success("Password updated successfully");
            navigate("/login", { replace: true });
        } else if (result.expired) {
            setToken(null);
        } else {
            toast.error(result.limited ? "Too many attempts. Try again later." : "Unable to update your password. Please try again.");
        }
    };

    return (

        <div className="forgot-password-page">

            <form
                className="forgot-password-form"
                onSubmit={handleSubmit}
            >

                <h2>
                    Reset Password
                </h2>

                {token ? <>
                <input
                    type="password"
                    autoComplete="new-password"
                    required minLength={8} maxLength={128}
                    placeholder="New Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(
                            e.target.value
                        )
                    }
                />

                <input
                    type="password"
                    autoComplete="new-password"
                    required minLength={8} maxLength={128}
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) =>
                        setConfirmPassword(
                            e.target.value
                        )
                    }
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Updating..." : "Update Password"}
                </button>
                </> : <p role="alert">
                    This reset link is missing, expired, or already used.{" "}
                    <Link to="/forgot-password">Request a new link</Link>
                </p>}

            </form>

        </div>

    );
};

export default ResetPassword;