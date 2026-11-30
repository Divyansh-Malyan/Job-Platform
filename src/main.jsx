import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// These stylesheets share global selectors. Keep their original cascade order
// on every route while the page components load on demand.
import './index.css'
import './pages/LoginPage/LoginPage.css'
import './pages/SignUp/SignUp.css'
import './pages/Student/Student.css'
import './pages/AboutUs/AboutUs.css'
import './pages/ContactUs/ContactUs.css'
import './pages/RecruiterPost/RecruiterPost.css'
import './pages/JobDetail/Jobdetail.css'
import './components/Navbar/Navbar.css'
import './components/footer/Footer.css'
import './pages/HomePage/HomePage.css'
import './pages/JobsPage/JobPage.css'
import './pages/EditProfile/EditProfile.css'
import './pages/MyApplication/MyApplication.css'
import './pages/RecruiterDashboard/RecruiterDashboard.css'
import './pages/ManageJobs/ManageJobs.css'
import './pages/ViewApplicants/ViewApplicants.css'
import './pages/SavedJob/SavedJob.css'
import './pages/StudentView/StudentView.css'
import './pages/EditJob/EditJob.css'
import './pages/Notification/Notification.css'
import './pages/Setting/Setting.css'
import './pages/ForgotPassword/ForgotPassword.css'
import './pages/ResetPassword/ResetPassword.css'
import './pages/RecruiterProfile/RecruiterProfile.css'
import './pages/EditRecruiterCompany/EditRecruiterCompany.css'
import App from './App.jsx'

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./api/queries";
import useUserStore from "./store/userStore";

useUserStore.subscribe((next, previous) => {
  if (next.user?.id !== previous.user?.id) queryClient.removeQueries({ queryKey: ["account"] });
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}><App /></QueryClientProvider>
  </StrictMode>,
)
