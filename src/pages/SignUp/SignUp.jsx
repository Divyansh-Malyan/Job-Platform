import React, { useState } from 'react';
import './SignUp.css';
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import useUserStore from "../../store/userStore";
import toast from 'react-hot-toast';
import { signup, completeRegistration } from '../../utils/Auth_Client';

const SignUp = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const user = useUserStore(s => s.user);
    const resume = useUserStore(s => s.registrationPending);
    const loading = useUserStore(s => s.loading);
    const [busy, setBusy] = useState(false);
    const [finished, setFinished] = useState(false);
    const [choice, setChoice] = useState("");
    const role = resume ? (user.role || choice) : location.pathname === "/signup-recruiter" ? "recruiter" : "candidate";

    const finishOnly = finished || Boolean(user && !resume);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [repeatPassword, setRepeatPassword] = useState('');
    const [name, setName] = useState('');
    const [companyName, setCompanyName] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (busy || loading) return;
        if (!finishOnly) {
            if (!role) return toast.error("Choose your account type");
            if (role === "recruiter" && !companyName.trim()) return toast.error("Please enter your company name");
            if (!resume && (!name || !email || !password || !repeatPassword)) return toast.error("Please fill all fields");
            if (!resume && password !== repeatPassword) return toast.error("Passwords do not match");
        }
        setBusy(true);
        try {
            if (!finishOnly) {
                const result = resume ? await completeRegistration(user.id, role, companyName)
                    : await signup(name, email, password, role, companyName);
                if (!result.success) {
                    toast.error(result.message);
                    await useUserStore.getState().initializeUser({ fresh: true });
                    return;
                }
                setFinished(true);
            }
            const out = await useUserStore.getState().signOut();
            if (!out.success) return toast.error(out.message);
            toast.success(finished || !user || resume ? "Account created successfully" : "Logged out successfully");
            navigate("/login");
        } finally { setBusy(false); }
    }

    if (resume && user.registrationProvider === "google") return <Navigate replace to="/google-return" />;
    return (
        <div className='signup-page'>

            <div className='Left-Image'>
                <h1>
                    Connecting the right <span>talent</span>
                    <br />
                    with the right <span>jobs.</span>
                </h1>
            </div>

            <form className='left-side-form' onSubmit={handleSubmit}>

                {finishOnly ? <h1>Account registered</h1> : <>
                {resume && !user.role && <label>Account type <select value={choice} onChange={e => setChoice(e.target.value)}>
                    <option value="">Choose account type</option><option value="candidate">Candidate</option><option value="recruiter">Recruiter</option>
                </select></label>}
                <h1>{resume ? "Complete registration" : role === "recruiter" ? "Recruiter Sign Up" : "Candidate Sign Up"}</h1>

                <input
                    type="text"
                    disabled={resume} value={resume ? user.name : name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder='Your full name'
                />

                <input
                    type="email"
                    disabled={resume} value={resume ? user.email : email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='Your email'
                />

                {role === "recruiter" && (
                    <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder='Company name'
                    />
                )}

                {!resume && <><input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder='Password'
                />

                <input
                    type="password"
                    value={repeatPassword}
                    onChange={(e) => setRepeatPassword(e.target.value)}
                    placeholder='Repeat Password'
                /></>}
                </>}

                <button className='submit-button' type='submit' disabled={loading || busy}>
                    {finishOnly ? 'Sign out and go to login' : resume ? 'Complete registration' : 'Sign Up'}
                </button>

                <div className="divider">
                    <hr />
                    <span>or</span>
                    <hr />
                </div>


                <section className='sign-up-redirect-m'>

                    <section className='login-redirect'>
                        <p>Already have an account?</p>
                        <Link to="/login">Log In</Link>
                    </section>

                    {role === "candidate" && (
                        <section className='recruiter-redirect'>
                            <p>Want to Sign-Up as a recruiter?</p>
                            <Link to="/signup-recruiter">Sign Up</Link>
                        </section>
                    )}

                    {role === "recruiter" && (
                        <section className='recruiter-redirect'>
                            <p>Want to Sign-Up as a candidate?</p>
                            <Link to="/sign-up">Sign Up</Link>
                        </section>
                    )}

                </section>

            </form>
        </div>
    )
}

export default SignUp;