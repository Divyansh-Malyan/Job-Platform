import { useListing } from "../../components/useListing";
import Pagination from "../../components/Pagination";
import toast from "react-hot-toast";
import "./ManageJobs.css";
import { useNavigate } from "react-router-dom";
import { closeJob, deleteJob } from "../../api/jobApi";
import useUserStore from "../../store/userStore";

const ManageJobs = () => {

    const navigate = useNavigate();

    const accountId = useUserStore(s => s.profile ? s.user?.id : null);
    const { query, search, editSearch: setSearch, onPage } = useListing(`/jobs/recruiter/${accountId}`, accountId, "recruiterJobs");
    const filteredJobs = query.data?.jobs ?? [];
    const stats = query.data?.stats ?? {};
    const { total: totalJobs = 0, active: activeJobs = 0, closed: closedJobs = 0, applicants: totalApplicants = 0 } = stats;

    if (query.isLoading) return <p role="status">Loading…</p>;
    if (query.isError) return <p role="alert">Unable to load results. <button onClick={() => query.refetch()}>Retry</button></p>;

    const handleCloseJob = async (jobId) => {
        try {
            await closeJob(jobId);

            toast.success("Job Closed");

        } catch {
            toast.error("Failed To Close Job");
        }
    };

    const handleDeleteJob = async (jobId) => {
        try {
            await deleteJob(jobId);

            toast.success("Job Deleted");

        } catch {
            toast.error("Failed To Delete Job");
        }
    };

    return (
        <div className="manage-jobs-page">

            {/* HERO */}

            <section className="manage-jobs-hero">

                <h1>Manage Jobs</h1>

                <p>
                    View, edit and track all your job postings.
                </p>

                <button
                    className="primary-btn"
                    onClick={() => navigate("/recruiterpost")}
                >
                    + Post New Job
                </button>

            </section>

            <div className="manage-jobs-container">

                {/* STATS */}

                <div className="stats-grid">

                    <div className="stat-card">
                        <h2>{totalJobs}</h2>
                        <p>Total Jobs</p>
                    </div>

                    <div className="stat-card">
                        <h2>{activeJobs}</h2>
                        <p>Active Jobs</p>
                    </div>

                    <div className="stat-card">
                        <h2>{closedJobs}</h2>
                        <p>Closed Jobs</p>
                    </div>

                    <div className="stat-card">
                        <h2>{totalApplicants}</h2>
                        <p>Total Applicants</p>
                    </div>

                </div>

                {/* FILTERS */}

                <div className="filter-bar">

                    <input
                        type="text"
                        placeholder="Search jobs..."
                        className="search-box"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                    <select>
                        <option>All</option>
                        <option>Active</option>
                        <option>Closed</option>
                        <option>Draft</option>
                    </select>

                    <select>
                        <option>Newest</option>
                        <option>Oldest</option>
                        <option>Most Applicants</option>
                    </select>

                </div>

                {/* EMPTY STATE */}

                <Pagination pagination={query.data?.pagination} onPage={onPage} />
                {filteredJobs.length === 0 ? (

                    <div className="empty-state">

                        <div className="empty-icon">
                            📄
                        </div>

                        <h2>No Jobs Found</h2>

                        <p>
                            Try another search or create a new job.
                        </p>

                        <button
                            className="primary-btn"
                            onClick={() =>
                                navigate("/recruiterpost")
                            }
                        >
                            Post Job
                        </button>

                    </div>

                ) : (

                    <div className="jobs-grid">

                        {filteredJobs.map((job) => (

                            <div
                                key={job.id}
                                className="job-manage-card"
                            >

                                <h3>{job.role}</h3>

                                <p className="job-meta">
                                    {job.company_name} • {job.location_job} • {job.job_type} • {job.salary}
                                </p>

                                <div className="job-details">

                                    <p>
                                        <strong>Posted:</strong>{" "}
                                        {new Date(job.created_at).toLocaleDateString()}
                                    </p>

                                    <p className="applicant-count">
                                        👥 {job.applicants || 0} Applicants
                                    </p>

                                </div>

                                <span
                                    className={`job-status ${job.status.toLowerCase()}`}
                                >
                                    {job.status}
                                </span>

                                <div className="job-actions">

                                    <button
                                        className="primary-btn"
                                        onClick={() =>
                                            navigate(
                                                `/job/${job.id}/applicants`
                                            )
                                        }
                                    >
                                        View Applicants
                                    </button>

                                    <button
                                        className="secondary-btn"
                                        onClick={() =>
                                            navigate(
                                                `/edit-job/${job.id}`
                                            )
                                        }
                                    >
                                        Edit Job
                                    </button>

                                    <button
                                        className="secondary-btn"
                                        disabled={job.status === "Closed"}
                                        onClick={() => handleCloseJob(job.id)}
                                    >
                                        Close Job
                                    </button>

                                    <button
                                        className="danger-btn"
                                        onClick={() => handleDeleteJob(job.id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default ManageJobs;