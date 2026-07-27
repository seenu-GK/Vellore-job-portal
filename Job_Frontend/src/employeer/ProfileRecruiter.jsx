import React from "react";
import "./ProfileRecruiter.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaGlobe,
  FaMapMarkerAlt,
  FaUsers,
  FaBriefcase,
  FaUserCheck,
  FaEdit,
} from "react-icons/fa";

const ProfileRecruiter = () => {
  return (
    <div className="recruiter-profile">

      {/* Header */}

      <div className="profile-header">

        <div className="profile-left">

          <img
            src="https://ui-avatars.com/api/?name=Rejuvine+Souls&background=111111&color=fff&size=150"
            alt="Company Logo"
          />

          <div>

            <h2>Rejuvine Souls</h2>

            <p>HR Manager</p>

            <span>
              <FaMapMarkerAlt />
              Chennai, Tamil Nadu
            </span>

          </div>

        </div>

        <button className="edit-btn">
          <FaEdit />
          Edit Profile
        </button>

      </div>

      {/* Company Information */}

      <div className="card">

        <h3>Company Information</h3>

        <div className="info-grid">

          <div className="info-box">

            <label>Company Name</label>

            <p>Rejuvine Souls</p>

          </div>

          <div className="info-box">

            <label>Email</label>

            <p>
              <FaEnvelope />
              hr@rejuvinesouls.com
            </p>

          </div>

          <div className="info-box">

            <label>Phone</label>

            <p>
              <FaPhoneAlt />
              +91 9876543210
            </p>

          </div>

          <div className="info-box">

            <label>Website</label>

            <p>
              <FaGlobe />
              www.rejuvinesouls.com
            </p>

          </div>

          <div className="info-box">

            <label>Industry</label>

            <p>Information Technology</p>

          </div>

          <div className="info-box">

            <label>Company Size</label>

            <p>50 - 100 Employees</p>

          </div>

        </div>

      </div>

      {/* About Company */}

      <div className="card">

        <h3>About Company</h3>

        <p className="about">
          Rejuvine Souls is a growing recruitment company focused on hiring
          talented software developers. We recruit skilled professionals in
          React.js, Node.js, Express.js, MongoDB, JavaScript and Full Stack
          Development for startups and enterprise companies.
        </p>

      </div>

      {/* Statistics */}

      <div className="stats">

        <div className="stat-card">
          <FaBriefcase />
          <h2>18</h2>
          <p>Total Jobs</p>
        </div>

        <div className="stat-card">
          <FaUsers />
          <h2>146</h2>
          <p>Applicants</p>
        </div>

        <div className="stat-card">
          <FaUserCheck />
          <h2>24</h2>
          <p>Shortlisted</p>
        </div>

        <div className="stat-card">
          <FaBriefcase />
          <h2>12</h2>
          <p>Active Jobs</p>
        </div>

      </div>
            {/* Recent Jobs */}

      <div className="card">

        <h3>Recent Job Posts</h3>

        <table className="job-table">

          <thead>

            <tr>
              <th>Job Title</th>
              <th>Location</th>
              <th>Experience</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>MERN Stack Developer</td>
              <td>Chennai</td>
              <td>2 Years</td>
              <td>
                <span className="active">Active</span>
              </td>
              <td>
                <button className="view-btn">
                  View
                </button>
              </td>
            </tr>

            <tr>
              <td>React Developer</td>
              <td>Bangalore</td>
              <td>1 Year</td>
              <td>
                <span className="closed">Closed</span>
              </td>
              <td>
                <button className="view-btn">
                  View
                </button>
              </td>
            </tr>

            <tr>
              <td>Node.js Developer</td>
              <td>Hyderabad</td>
              <td>3 Years</td>
              <td>
                <span className="active">Active</span>
              </td>
              <td>
                <button className="view-btn">
                  View
                </button>
              </td>
            </tr>

            <tr>
              <td>Frontend Developer</td>
              <td>Pune</td>
              <td>2 Years</td>
              <td>
                <span className="active">Active</span>
              </td>
              <td>
                <button className="view-btn">
                  View
                </button>
              </td>
            </tr>

          </tbody>

        </table>

      </div>

      {/* Company Gallery */}

      <div className="card">

        <h3>Office Gallery</h3>

        <div className="gallery">

          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600"
            alt=""
          />

          <img
            src="https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=600"
            alt=""
          />

          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600"
            alt=""
          />

        </div>

      </div>

      {/* Bottom Buttons */}

      <div className="bottom-buttons">

        <button className="edit-btn">
          Edit Company
        </button>

        <button className="logout-btn">
          Logout
        </button>

      </div>

    </div>
  );
};

export default ProfileRecruiter;