import React from "react";
import "./Homepage.css";
import NavEmployer from "./NavEmployer";

const Homepage = () => {
  const token = localStorage.getItem("token");

  return (
    <>


      <div className="home-container">
        {/* Hero Section */}
        <div className="hero">
          <div className="hero-left">
            <h1>Welcome Recruiter 👋</h1>
            <p>
              Find the best candidates for your company. Post jobs,
              manage applications, and hire faster.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn">Post a Job</button>
              <button className="secondary-btn">View Applicants</button>
            </div>
          </div>

          <div className="hero-right">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Recruiter"
            />
          </div>
        </div>

        {/* Statistics */}
        <div className="stats">
          <div className="card">
            <h2>25</h2>
            <p>Active Jobs</p>
          </div>

          <div className="card">
            <h2>132</h2>
            <p>Total Applications</p>
          </div>

          <div className="card">
            <h2>18</h2>
            <p>Shortlisted</p>
          </div>

          <div className="card">
            <h2>7</h2>
            <p>Interviews</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="actions">
          <h2>Quick Actions</h2>

          <div className="action-grid">
            <div className="action-card">
              <h3>➕ Post New Job</h3>
              <p>Create a new job opening.</p>
            </div>

            <div className="action-card">
              <h3>📄 Manage Jobs</h3>
              <p>Edit or remove your posted jobs.</p>
            </div>

            <div className="action-card">
              <h3>👨‍💼 Applicants</h3>
              <p>View all candidate applications.</p>
            </div>

            <div className="action-card">
              <h3>📅 Schedule Interviews</h3>
              <p>Arrange interviews with candidates.</p>
            </div>
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="recent">
          <h2>Recently Posted Jobs</h2>

          <table>
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Location</th>
                <th>Status</th>
                <th>Applicants</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>MERN Stack Developer</td>
                <td>Chennai</td>
                <td>Open</td>
                <td>35</td>
              </tr>

              <tr>
                <td>React Developer</td>
                <td>Bangalore</td>
                <td>Open</td>
                <td>21</td>
              </tr>

              <tr>
                <td>Node.js Developer</td>
                <td>Remote</td>
                <td>Closed</td>
                <td>48</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Homepage;