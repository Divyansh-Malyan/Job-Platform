import { useLocalToday, wasPostedToday } from "../../components/useLocalToday";
import { Link, useNavigate } from "react-router-dom";
import "./HomePage.css";
import Spotify from "../../assets/Spotify.svg";
import Asana from "../../assets/Asana.svg";
import Slack from "../../assets/Slack.svg";
import Linear from "../../assets/Linear.svg";
import Adobe from "../../assets/Adobe.svg";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import JobSkeletons from "../../components/JobSkeletons";
import useUserStore from "../../store/userStore";
import { read } from "../../api/queries";



const HomeSections = lazy(() => import("./HomeSections"));

const Home = () => {
  const navigate = useNavigate();
  const today = useLocalToday();
  const [searchTerm, setSearchTerm] = useState("");
  const recent = useQuery({
    queryKey: ["jobs", "recent"],
    queryFn: ({ signal }) => read("/jobs/recent", signal),
  });
  const sectionsStart = useRef(null);
  const [showSections, setShowSections] = useState(() => !("IntersectionObserver" in window));
  useEffect(() => {
    if (showSections) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) setShowSections(true);
    }, { rootMargin: "800px" });
    observer.observe(sectionsStart.current);
    return () => observer.disconnect();
  }, [showSections]);
  const jobs = recent.data?.jobs ?? [];
  const role = useUserStore(state => state.profile?.role);

  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <h1>
          {
            role === "recruiter"
              ? "Hire Top Talent Faster"
              : "Find the Career You Deserve"
          }
        </h1>

        <p>
          {
            role === "recruiter"
              ? "Post jobs, manage applicants and build your dream team."
              : "Discover internships, full-time roles, and opportunities from top companies."
          }
        </p>

        {
          role === "recruiter" ? (

            <div className="hero-search">

              <Link
                to="/recruiterpost"
                className="primary-btn"
              >
                Post Job
              </Link>

            </div>

          ) : (

            <form
              className="hero-search"
              onSubmit={(e) => {
                e.preventDefault();
                navigate(
                  `/jobs?search=${encodeURIComponent(searchTerm)}`
                );
              }}
            >

              <input
                type="text"
                placeholder="Search jobs, skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <button
                type="submit"
                className="primary-btn"
              >
                Search Jobs
              </button>

            </form>

          )
        }
      </section>
      <div className="trusted-wrapper">
        <div className="trusted-by">
          <img src={Spotify} alt="Spotify" />
          <img src={Slack} alt="Slack" />
          <img src={Adobe} alt="Adobe" />
          <img src={Asana} alt="Asana" />
          <img src={Linear} alt="Linear" />

          <img src={Spotify} alt="Spotify" />
          <img src={Slack} alt="Slack" />
          <img src={Adobe} alt="Adobe" />
          <img src={Asana} alt="Asana" />
          <img src={Linear} alt="Linear" />

          <img src={Spotify} alt="Spotify" />
          <img src={Slack} alt="Slack" />
          <img src={Adobe} alt="Adobe" />
          <img src={Asana} alt="Asana" />
          <img src={Linear} alt="Linear" />
        </div>
      </div>

      {/* Recent jobs */}
      <section className="recent-jobs">

        <div className="recent-header">
          <div>
            <h2>
              {
                role === "recruiter"
                  ? "Recently Posted Jobs"
                  : "Recent Jobs Available"
              }
            </h2>
            <p>Find the latest opportunities from top companies.</p>
          </div>

          <Link to="/jobs">View all</Link>
        </div>

        <div className="job-list">

          {recent.isPending && <JobSkeletons />}
          {recent.isError && <p role="alert">Unable to refresh recent jobs. <button onClick={() => recent.refetch()}>Retry</button></p>}
          {recent.isSuccess && jobs.length === 0 && <p>No recent jobs.</p>}
          {jobs.map((job) => (

            <div
              className="job-card"
              key={job.id}
            >

              {wasPostedToday(job.created_at, today) && (
                <div className="job-top">
                  <span className="job-time" title="Posted today">New</span>
                </div>
              )}

              <div className="job-title-row">

                <img loading="lazy"
                  className="job-logo"
                  src={
                    job.logo_url
                  }
                  alt={job.company_name}
                />

                <div>
                  <h3>{job.role}</h3>

                  <p className="company-name">
                    {job.company_name || "Company"}
                  </p>
                </div>

              </div>

              <div className="job-bottom">

                <div className="job-tag">

                  <span>{job.job_type}</span>

                  <span>{job.salary}</span>

                  <span>{job.location_job}</span>

                  <span>{job.exp_required}</span>

                </div>

                <Link
                  to={`/jobdetail/${job.id}`}
                  className="job-btn"
                >
                  Job Details
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

      <div ref={sectionsStart} />
      {showSections && <Suspense fallback={<p role="status">Loading sections…</p>}>
        <HomeSections role={role} />
      </Suspense>}
    </div>
  );
};

export default Home;