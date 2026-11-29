import React, { useEffect, useState } from 'react'
import { completeRegistration } from "./utils/Auth_Client";
import ScrollToTop from "./components/ScrollToTop";
import LoginPage from './pages/LoginPage/LoginPage';
import SignUp from './pages/SignUp/SignUp';
import Student from './pages/Student/Student';
import AboutUs from './pages/AboutUs/AboutUs';
import Contact from './pages/ContactUs/ContactUs';
import RecruiterPost from './pages/RecruiterPost/RecruiterPost';
import JobDetail from './pages/JobDetail/Jobdetail';
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Home from './pages/HomePage/HomePage';
import HomeLayout from './components/HomeLayout';
import JobsPage from './pages/JobsPage/JobPage'
import { Toaster } from "react-hot-toast";
import useUserStore from "./store/userStore";
import EditProfile from "./pages/EditProfile/EditProfile";
import MyApplications from './pages/MyApplication/MyApplication';
import RecruiterDashboard from './pages/RecruiterDashboard/RecruiterDashboard';
import ManageJobs from "./pages/ManageJobs/ManageJobs";
import ViewApplicants from "./pages/ViewApplicants/ViewApplicants";
import SavedJobs from "./pages/SavedJob/SavedJob";
import StudentView from "./pages/StudentView/StudentView";
import EditJob from "./pages/EditJob/EditJob"
import Notifications from "./pages/Notification/Notification";
import Settings from "./pages/Setting/Setting";
import ForgotPassword
  from "./pages/ForgotPassword/ForgotPassword";
import ResetPassword
  from "./pages/ResetPassword/ResetPassword";
import RecruiterProfile
  from "./pages/RecruiterProfile/RecruiterProfile";

import EditRecruiterCompany
  from "./pages/EditRecruiterCompany/EditRecruiterCompany";



function GoogleReturn() {
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    async function finish() {
      const initialize = useUserStore.getState().initializeUser;
      const account = await initialize();
      if (!active) return;
      if (!account.success || !account.user) throw new Error("Unable to confirm your session.");
      if (account.registrationPending) {
        if (account.user.registrationProvider !== "google") {
          navigate("/sign-up", { replace: true });
          return;
        }
        const result = await completeRegistration(account.user.id, "candidate");
        if (!active) return;
        if (!result.success) throw new Error(result.message);
        const updated = await initialize({ fresh: true });
        if (!active) return;
        if (updated.user?.id !== account.user.id || updated.registrationPending) {
          throw new Error("Unable to confirm your candidate profile.");
        }
      }
      navigate("/", { replace: true });
    }
    finish().catch(err => { if (active) setError(err.message); });
    return () => { active = false; };
  }, [navigate, attempt]);
  return <main className="login-page">{error ? <section>
    <p role="alert">{error}</p>
    <button onClick={() => { setError(""); setAttempt(n => n + 1); }}>Retry</button>
    <Link to="/login">Back to login</Link>
  </section> : <p role="status">Finishing Google sign-in…</p>}</main>;
}

const AccountRoutes = () => {
  const location = useLocation();
  const pending = useUserStore(s => s.registrationPending);
  const user = useUserStore(s => s.user);

  const initializeUser = useUserStore((state) => state.initializeUser);

  useEffect(() => {
    const refresh = () => { if (!document.hidden) initializeUser(); };
    initializeUser();
    document.addEventListener("visibilitychange", refresh);
    const timer = window.setInterval(refresh, 300000);
    return () => { document.removeEventListener("visibilitychange", refresh); clearInterval(timer); };
  }, [initializeUser]);

  if (pending && !["/sign-up", "/signup-recruiter", "/login", "/google-return", "/forgot-password", "/reset-password"].includes(location.pathname)) {
    if (user.registrationProvider === "google") return <Navigate replace to="/google-return" />;
    return <Navigate replace to={user.role === "recruiter" ? "/signup-recruiter" : "/sign-up"} />;
  }

  return (

    <>
      <Toaster position="top-right" />


        <ScrollToTop />

        <Routes>
          {/* With navbar */}

          <Route element={<HomeLayout key={user?.id || "guest"} />}>
            <Route path="/" element={<Home />} />
          </Route>

          <Route element={<MainLayout key={user?.id || "guest"} />}>
            <Route path="/student/profile" element={<Student />} />
            <Route path='/about' element={<AboutUs />} />
            <Route path='/jobs' element={<JobsPage />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/recruiterpost' element={<RecruiterPost />} />
            <Route path='/jobdetail/:id' element={<JobDetail />} />
            <Route path="/edit-profile" element={<EditProfile />} />
            <Route path="/myapplications" element={<MyApplications />} />
            <Route path="/recruiterdashboard" element={<RecruiterDashboard />} />
            <Route path="/manage-jobs" element={<ManageJobs />} />
            <Route path="/job/:jobId/applicants" element={<ViewApplicants key={location.pathname} />} />
            <Route path="/saved-jobs" element={<SavedJobs />} />
            {/* <Route path="/student/:id" element={<StudentView key={location.pathname} />} /> */}
            <Route path="/edit-job/:id" element={<EditJob key={location.pathname} />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
            {/* <Route path="/job/:jobId/applicants" element={<ViewApplicants key={location.pathname} />} /> */}
            <Route
              path="/student/:studentId"
              element={<StudentView key={location.pathname} />}
            />
            <Route
              path="/recruiter-profile"
              element={<RecruiterProfile />}
            />

            <Route
              path="/edit-recruiter-company"
              element={<EditRecruiterCompany />}
            />


          </Route>
          {/* Without navbar */}

          <Route path="/google-return" element={<GoogleReturn />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/signup-recruiter" element={<SignUp />} />
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password"
            element={<ResetPassword />}
          />
        </Routes>

    </>
  )
}

export default function App() { return <BrowserRouter><AccountRoutes /></BrowserRouter>; }
