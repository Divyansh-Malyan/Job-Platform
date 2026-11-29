import React, { useState } from 'react';
import './LoginPage.css';
import google from '../../assets/google.svg';
import { Link, useNavigate, useLocation } from "react-router-dom";
import { login, loginWithGoogle } from '../../utils/Auth_Client'
import toast from 'react-hot-toast';
import useUserStore from "../../store/userStore";



const LoginPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const initializeUser = useUserStore((state) => state.initializeUser);

    const [busy, setBusy] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const oauthError = new URLSearchParams(location.search).get("error");
    const startGoogle = async () => {
        setBusy(true);
        const result = await loginWithGoogle();
        if (!result.success) {
            setBusy(false);
            toast.error(result.message);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();   // 🔥 prevent page reload

        if (!email || !password) {
            toast.error("Please fill all fields");
            return;
        }

        setBusy(true);
        try {
            const res = await login(email, password);
            if (!res.success) return toast.error(res.message);
            const account = await initializeUser({ fresh: true });
            if (!account.success || account.user?.id !== res.user.id) {
                return toast.error("Unable to verify your session. Please try again.");
            }
            toast.success("Login successful 🚀");
            if (account.registrationPending) {
                navigate(account.user.role === "recruiter" ? "/signup-recruiter" : "/sign-up");
            } else {
                const target = location.state?.redirectTo;
                navigate(typeof target === "string" && /^\/(?![/\\])/.test(target) ? target : "/");
            }
        } finally { setBusy(false); }
    }
    return (
        <div className='login-page'>


            <form
                onSubmit={handleSubmit}
                className='left-side-form'>
                <h2>Log In</h2>
                {oauthError && <p role="alert">{oauthError === "access_denied"
                    ? "Google sign-in was cancelled."
                    : "Google sign-in was unsuccessful. If you already have an account, use your original sign-in method."}</p>}

                <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='Your email' />


                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder='password' />

                <button className='submit-button' type='submit' disabled={busy}>Log In</button>

                <Link
                    className="forget-pass"
                    to="/forgot-password"
                >
                    Forgot password?
                </Link>

                <div className="divider">
                    <hr />
                    <span>or</span>
                    <hr />
                </div>
                <div className="google-login-note">
                    <p>Student Login Only</p>
                </div>

                <div className='social-login-buttons'>
                    <button type="button" disabled={busy} onClick={startGoogle}>
                        <img src={google} alt="Google Icon" />
                        Continue with Google
                    </button>
                </div>

                <section className='sign-up-redirect'>
                    <p>Don't have an account?</p>
                    <Link to="/sign-up">Sign Up</Link>
                </section>
            </form>

            <div className='right'>
                <h1>Connecting the right <span>talent</span><br /> with the right <span>jobs.</span></h1>
            </div>
        </div>

    )
}

export default LoginPage
