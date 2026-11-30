import { Link } from "react-router-dom";
import Agriculture from "../../assets/Agriculture.svg";
import Metal from "../../assets/Metal.svg";
import Commerce from "../../assets/Commerce.svg";
import Construction from "../../assets/Construction.svg";
import Hotel from "../../assets/Hotel.svg";
import Education from "../../assets/Education.svg";
import Finence from "../../assets/Finence.svg";
import Transport from "../../assets/Transport.svg";

export default function HomeSections({ role }) {
  return <>
      {/* CATEGORY SECTION */}
      <section className="categories">

        <div className="category-header">
          <h2>Browse by Category</h2>
          <p>
            Discover opportunities from different industries and find the perfect career path.
          </p>
        </div>

        <div className="category-grid">

          <div className="category-card">
            <div className="category-icon">
              <img loading="lazy" src={Agriculture} alt="Agriculture" />
            </div>
            <h3>Agriculture</h3>
            <span>1254 Jobs</span>
          </div>

          <div className="category-card">
            <div className="category-icon">
              <img loading="lazy" src={Metal} alt="Metal" />
            </div>
            <h3>Metal Production</h3>
            <span>816 Jobs</span>
          </div>

          <div className="category-card">
            <div className="category-icon"><img loading="lazy" src={Commerce} alt="Commerce" /></div>
            <h3>Commerce</h3>
            <span>2082 Jobs</span>
          </div>

          <div className="category-card">
            <div className="category-icon"><img loading="lazy" src={Construction} alt="Construction" /></div>
            <h3>Construction</h3>
            <span>1520 Jobs</span>
          </div>

          <div className="category-card">
            <div className="category-icon"><img loading="lazy" src={Hotel} alt="Hotel" /></div>
            <h3>Hotels & Tourism</h3>
            <span>1022 Jobs</span>
          </div>

          <div className="category-card">
            <div className="category-icon"><img loading="lazy" src={Education} alt="Education" /></div>
            <h3>Education</h3>
            <span>1496 Jobs</span>
          </div>

          <div className="category-card">
            <div className="category-icon"><img loading="lazy" src={Finence} alt="Finence" /></div>
            <h3>Financial Services</h3>
            <span>1529 Jobs</span>
          </div>

          <div className="category-card">
            <div className="category-icon"><img loading="lazy" src={Transport} alt="Transport" /></div>
            <h3>Transport</h3>
            <span>1244 Jobs</span>
          </div>

        </div>

      </section>

      {/* STATS */}
      <section className="stats">
        <div>
          <h2>12K+</h2>
          <p>Matches Made</p>
        </div>
        <div>
          <h2>50k+</h2>
          <p>Tech Jobs</p>
        </div>
        <div>
          <h2>25K+</h2>
          <p>Startup Ready Candidates</p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">

        {
          role === "recruiter" ? (

            <>

              <div className="feature-card">
                <h3>Post Jobs Instantly</h3>
                <p>
                  Reach thousands of candidates in minutes.
                </p>
              </div>

              <div className="feature-card">
                <h3>Applicant Tracking</h3>
                <p>
                  Manage applications from one dashboard.
                </p>
              </div>

              <div className="feature-card">
                <h3>Candidate Profiles</h3>
                <p>
                  Review resumes, skills and experience easily.
                </p>
              </div>

              <div className="feature-card">
                <h3>Hiring Dashboard</h3>
                <p>
                  Track recruitment progress efficiently.
                </p>
              </div>

            </>

          ) : (

            <>

              <div className="feature-card">
                <h3>Verified Employers</h3>
                <p>
                  Every company is reviewed before posting jobs.
                </p>
              </div>

              <div className="feature-card">
                <h3>One Click Apply</h3>
                <p>
                  Apply to multiple roles quickly and efficiently.
                </p>
              </div>

              <div className="feature-card">
                <h3>Smart Filters</h3>
                <p>
                  Filter by tech stack, salary, location and more.
                </p>
              </div>

              <div className="feature-card">
                <h3>Profile Visibility</h3>
                <p>
                  Let recruiters find you directly.
                </p>
              </div>

            </>

          )
        }

      </section>

      {/* HOW IT WORKS */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">

          {
            role === "recruiter" ? (

              <>

                <div>
                  <h3>
                    1. Create Company Profile
                  </h3>

                  <p>
                    Build trust with candidates.
                  </p>
                </div>

                <div>
                  <h3>
                    2. Post Jobs
                  </h3>

                  <p>
                    Reach qualified talent instantly.
                  </p>
                </div>

                <div>
                  <h3>
                    3. Hire Candidates
                  </h3>

                  <p>
                    Review applications and make offers.
                  </p>
                </div>

              </>

            ) : (

              <>

                <div>
                  <h3>
                    1. Create Profile
                  </h3>

                  <p>
                    Build your student profile and showcase your skills.
                  </p>
                </div>

                <div>
                  <h3>
                    2. Explore Jobs
                  </h3>

                  <p>
                    Browse opportunities that match your interests.
                  </p>
                </div>

                <div>
                  <h3>
                    3. Apply & Get Hired
                  </h3>

                  <p>
                    Submit applications and track progress easily.
                  </p>
                </div>

              </>

            )
          }

        </div>
      </section>

      {/* CTA BANNER */}
      {
        role !== "recruiter" && (

          <section className="career-banner">

            <div className="banner-content">

              <div className="banner-left">

                <h2>
                  Create A Better <br />
                  Future For Yourself
                </h2>

                <p>
                  Discover top opportunities, connect with recruiters,
                  and build a successful career with Hustler.
                </p>

                <Link
                  to="/jobs"
                  className="banner-btn"
                >
                  Search Job
                </Link>

              </div>

              <div className="banner-right"></div>

            </div>

          </section>

        )
      }

      {
        role === "recruiter" && (

          <section className="career-banner">

            <div className="banner-content">

              <div className="banner-left">

                <h2>
                  Find Your Next <br />
                  Great Hire
                </h2>

                <p>
                  Post jobs, review applicants and grow your team with Hustler.
                </p>

                <Link
                  to="/recruiterpost"
                  className="banner-btn"
                >
                  Post Job
                </Link>

              </div>

              <div className="banner-right"></div>

            </div>

          </section>

        )
      }

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-top">

          <div className="footer-brand">
            <h2>Hustler</h2>
            <p>
              Connecting talented students with startups and companies
              to build the future together.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>

            <Link to="/">Home</Link>
            <Link to="/jobs">Jobs</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-links">
            <h3>Categories</h3>

            <a href="/">Development</a>
            <a href="/">Design</a>
            <a href="/">Marketing</a>
            <a href="/">Finance</a>
          </div>

          <div className="footer-links">
            <h3>Contact</h3>

            <a href="mailto:hello@hustler.com">
              hello@hustler.com
            </a>

            <a href="tel:+911234567890">
              +91 12345 67890
            </a>

            <a href="/">
              Rishikesh, India
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Hustler. All rights reserved.
          </p>

          <div className="footer-socials">
            <a href="/">LinkedIn</a>
            <a href="/">Twitter</a>
            <a href="/">Instagram</a>
          </div>
        </div>

      </footer>
  </>;
}
