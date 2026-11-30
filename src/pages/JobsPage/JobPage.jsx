import { useLocalToday, wasPostedToday } from "../../components/useLocalToday";
import { useState } from "react";
import "./JobPage.css";
import Instagram from "../../assets/insta.svg";
import Tesla from "../../assets/tesla.svg";
import McDonalds from "../../assets/Mcdi.svg";
import Apple from "../../assets/Apple.svg";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { read } from "../../api/queries";
import { useListing } from "../../components/useListing";
import Pagination from "../../components/Pagination";
import JobSkeletons from "../../components/JobSkeletons";

function CompanyLogo({ url, name }) {
  const [failed, setFailed] = useState(false);
  if (!url?.trim() || failed) {
    return <span className="job-logo-name" aria-hidden="true">{name || "Company"}</span>;
  }
  return <img className="job-logo" src={url} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

const JobPage = () => {
  const navigate = useNavigate();
  const today = useLocalToday();
  const { query, params, search: searchTerm, editSearch: setSearchTerm, change, onPage } = useListing("/jobs");
  const locations = useQuery({ queryKey: ["jobs", "locations"], staleTime: 300_000,
    queryFn: ({ signal }) => read("/jobs/locations", signal) });
  const jobTypes = params.getAll("jobType");
  const experienceLevels = params.getAll("experience");
  const toggle = (key, values, item) => change(key, values.includes(item)
    ? values.filter(value => value !== item) : [...values, item].sort());
  const filteredJobs = query.data?.jobs ?? [];
  const pagination = query.data?.pagination;

  return (
    <div className="jobs-page">

      {/* HERO */}
      <section className="jobs-hero">
        <h1>Jobs</h1>
      </section>

      {/* MAIN */}
      <section className="jobs-main">

        {/* SIDEBAR */}
        <aside className="filters">

          <h3>Search by Job Title</h3>

          <input
            type="text"
            placeholder="Job title or company"
            className="search-input"
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />

          <div className="filter-section">
            <h4>Location</h4>

            <select
              value={params.get("location") || ""}
              onChange={(e) =>
                change("location", e.target.value)
              }
            >
              <option value="">
                All Cities
              </option>

              {(locations.data?.locations ?? [])
                .map(city => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
            </select>
          </div>

          <div className="filter-section">
            <h4>Job Type</h4>

            <label>
              <input
                type="checkbox"
                checked={jobTypes.includes("Full Time")}
                onChange={() =>
                  toggle("jobType", jobTypes, "Full Time")
                }
              />
              Full Time
            </label>
            <label>
              <input
                type="checkbox"
                checked={jobTypes.includes("Part Time")}
                onChange={() =>
                  toggle("jobType", jobTypes, "Part Time")
                }
              />
              Part Time
            </label>
            <label>
              <input
                type="checkbox"
                checked={jobTypes.includes("Internship")}
                onChange={() =>
                  toggle("jobType", jobTypes, "Internship")
                }
              />
              Internship
            </label>
            <label>
              <input
                type="checkbox"
                checked={jobTypes.includes("Freelance")}
                onChange={() =>
                  toggle("jobType", jobTypes, "Freelance")
                }
              />
              Freelance
            </label>
          </div>

          <div className="filter-section">
            <h4>Experience Level</h4>

            <label>
              <input
                type="checkbox"
                checked={experienceLevels.includes("Fresher")}
                onChange={() =>
                  toggle("experience", experienceLevels, "Fresher")
                }
              />
              Fresher
            </label>
            <label>
              <input
                type="checkbox"
                checked={experienceLevels.includes("Intermediate")}
                onChange={() =>
                  toggle("experience", experienceLevels, "Intermediate")
                }
              />
              Intermediate
            </label>
            <label>
              <input
                type="checkbox"
                checked={experienceLevels.includes("Expert")}
                onChange={() =>
                  toggle("experience", experienceLevels, "Expert")
                }
              />
              Expert
            </label>
          </div>

        </aside>

        {/* RIGHT */}
        <div className="jobs-content">

          <div className="jobs-topbar">

            <p>
              {pagination && `Showing ${filteredJobs.length} of ${pagination.totalRecords} jobs`}
            </p>

            <select
              className="sort-select"
              value={params.get("sort") || "latest"}
              onChange={(e) =>
                change("sort", e.target.value)
              }
            >
              <option value="latest">
                Latest First
              </option>

              <option value="oldest">
                Oldest First
              </option>

              <option value="company">
                Company Name A-Z
              </option>

              <option value="salary-high">
                Salary High-Low
              </option>

              <option value="salary-low">
                Salary Low-High
              </option>
            </select>

          </div>

          {locations.isError && <button onClick={() => locations.refetch()}>Retry locations</button>}

          <div className="jobs-list">

            {query.isPending ? <JobSkeletons /> : query.isError ? <p role="alert">Unable to load jobs. <button onClick={() => query.refetch()}>Retry</button></p> : filteredJobs.length === 0 ? (

              <div className="no-jobs">
                <h2>No jobs found</h2>
                <p>Try another keyword or filter.</p>
              </div>

            ) : (

              filteredJobs.map((job) => (

                <div className="job-card" key={job.id}>

                  {wasPostedToday(job.created_at, today) && (
                    <div className="job-top">
                      <span className="job-time" title="Posted today">New</span>
                    </div>
                  )}

                  <div className="job-middle">

                    <div className="job-info">

                      <CompanyLogo key={job.logo_url} url={job.logo_url} name={job.company_name} />

                      <div>
                        <h3>{job.role}</h3>
                        <h5 className="comp_name">
                          {job.company_name}
                        </h5>

                        <p>
                          {
                            job.description_job?.length > 180
                              ? `${job.description_job.slice(0, 180)}...`
                              : job.description_job
                          }
                        </p>
                      </div>

                    </div>

                    <button
                      className="details-btn"
                      onClick={() =>
                        navigate(`/jobdetail/${job.id}`)
                      }
                    >
                      Job Details
                    </button>

                  </div>

                  <div className="job-tags">
                    <span>{job.job_type}</span>
                    <span>{job.salary}</span>
                    <span>{job.location_job}</span>
                    <span>{job.exp_required}</span>
                  </div>

                </div>

              ))

            )}

          </div>
          <Pagination pagination={pagination} onPage={onPage} />
        </div>

      </section>

      {/* TOP COMPANIES */}
      <section className="top-companies">

        <div className="companies-header">
          <h2>Top Company</h2>

          <p>
            Discover leading companies actively hiring talented
            students and professionals.
          </p>
        </div>

        <div className="companies-grid">

          {/* CARD */}
          <div className="company-card">

            <div className="company-icon">
              <img loading="lazy"
                src={Instagram}
                alt="Instagram"
              />
            </div>

            <h3>Instagram</h3>

            <p>
              Build social experiences and connect billions
              of people worldwide.
            </p>

            <span>8 open jobs</span>

          </div>

          {/* CARD */}
          <div className="company-card">

            <div className="company-icon">
              <img loading="lazy"
                src={Tesla}
                alt="Tesla"
              />
            </div>

            <h3>Tesla</h3>

            <p>
              Shape the future of electric vehicles and
              sustainable technology.
            </p>

            <span>18 open jobs</span>

          </div>

          {/* CARD */}
          <div className="company-card">

            <div className="company-icon">
              <img loading="lazy"
                src={McDonalds}
                alt="McDonalds"
              />
            </div>

            <h3>McDonald’s</h3>

            <p>
              Join global operations and customer-focused
              innovation teams.
            </p>

            <span>12 open jobs</span>

          </div>

          {/* CARD */}
          <div className="company-card">

            <div className="company-icon">
              <img loading="lazy"
                src={Apple}
                alt="Apple"
              />
            </div>

            <h3>Apple</h3>

            <p>
              Create world-class products with cutting-edge
              hardware and software.
            </p>

            <span>9 open jobs</span>

          </div>

        </div>

      </section>

    </div>
  );
};

export default JobPage;