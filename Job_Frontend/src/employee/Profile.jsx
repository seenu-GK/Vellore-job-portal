import React from "react";
import "./Profile.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaBriefcase,
  FaGraduationCap,
  FaFilePdf,
  FaUserEdit,
  FaDownload,
  FaGlobe,
  FaBirthdayCake,
} from "react-icons/fa";

const Profile = () => {
  return (
    <div className="profile-page">

      {/* Cover Banner */}
      <div className="cover-banner"></div>

      {/* Profile Header */}
      <div className="profile-header">

        <div className="profile-left">

          <img
            src="https://i.pravatar.cc/180?img=12"
            alt="Profile"
            className="profile-image"
          />

          <div className="profile-content">
            <h1>Seenu G</h1>
            <h3>MERN Stack Developer</h3>

            <p>
              <FaMapMarkerAlt /> Chennai, Tamil Nadu
            </p>

            <span className="open-work">
              🟢 Open to Work
            </span>

          </div>

        </div>

        <div className="profile-buttons">
          <button>
            <FaUserEdit />
            Edit Profile
          </button>

          <button>
            <FaFilePdf />
            Upload Resume
          </button>
        </div>

      </div>

      {/* Statistics */}

      <div className="stats-grid">

        <div className="stat-box">
          <h2>24</h2>
          <p>Applied Jobs</p>
        </div>

        <div className="stat-box">
          <h2>12</h2>
          <p>Saved Jobs</p>
        </div>

        <div className="stat-box">
          <h2>5</h2>
          <p>Interviews</p>
        </div>

        <div className="stat-box">
          <h2>130</h2>
          <p>Profile Views</p>
        </div>

      </div>

      {/* About */}

      <section className="profile-card">

        <h2>About Me</h2>

        <p>
          Passionate MERN Stack Developer with 2 years of experience
          developing scalable web applications using React.js,
          Node.js, Express.js and MongoDB. Strong understanding
          of REST APIs, authentication, responsive UI and database
          design.
        </p>

      </section>

      {/* Personal Information */}

      <section className="profile-card">

        <h2>Personal Information</h2>

        <div className="info-grid">

          <div className="info-item">
            <FaEnvelope />
            <div>
              <label>Email</label>
              <span>seenu@gmail.com</span>
            </div>
          </div>

          <div className="info-item">
            <FaPhoneAlt />
            <div>
              <label>Phone</label>
              <span>+91 9876543210</span>
            </div>
          </div>

          <div className="info-item">
            <FaBirthdayCake />
            <div>
              <label>Date of Birth</label>
              <span>10 July 2000</span>
            </div>
          </div>

          <div className="info-item">
            <FaGlobe />
            <div>
              <label>Languages</label>
              <span>English, Tamil</span>
            </div>
          </div>

        </div>

      </section>

      {/* Professional */}

      <section className="profile-card">

        <h2>Professional Information</h2>

        <div className="info-grid">

          <div className="info-item">
            <FaBriefcase />
            <div>
              <label>Experience</label>
              <span>2 Years</span>
            </div>
          </div>

          <div className="info-item">
            <FaBriefcase />
            <div>
              <label>Current Company</label>
              <span>ABC Technologies</span>
            </div>
          </div>

          <div className="info-item">
            <FaBriefcase />
            <div>
              <label>Notice Period</label>
              <span>30 Days</span>
            </div>
          </div>

          <div className="info-item">
            <FaBriefcase />
            <div>
              <label>Preferred Location</label>
              <span>Chennai / Bangalore</span>
            </div>
          </div>

        </div>

      </section>

      {/* Skills */}

      <section className="profile-card">

        <h2>Skills</h2>

        <div className="skill-list">

          <span>React</span>
          <span>Node.js</span>
          <span>Express</span>
          <span>MongoDB</span>
          <span>Redux</span>
          <span>JWT</span>
          <span>Git</span>
          <span>REST API</span>
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Bootstrap</span>

        </div>

      </section>

      {/* Education */}

      <section className="profile-card">

        <h2>Education</h2>

        <div className="timeline">

          <FaGraduationCap className="timeline-icon"/>

          <div>

            <h3>Bachelor of Computer Applications</h3>

            <p>ABC College</p>

            <span>2020 - 2023</span>

          </div>

        </div>

      </section>

      {/* Experience */}

      <section className="profile-card">

        <h2>Experience</h2>

        <div className="timeline">

          <FaBriefcase className="timeline-icon"/>

          <div>

            <h3>MERN Stack Developer</h3>

            <p>ABC Technologies</p>

            <ul>

              <li>Developed Employee Management System</li>

              <li>Built Job Portal using MERN Stack</li>

              <li>Integrated REST APIs</li>

              <li>Implemented JWT Authentication</li>

              <li>Optimized application performance</li>

            </ul>

          </div>

        </div>

      </section>

      {/* Projects */}

      <section className="profile-card">

        <h2>Projects</h2>

        <div className="project-grid">

          <div className="project-box">
            <h3>Job Portal</h3>
            <p>React | Node | MongoDB</p>
          </div>

          <div className="project-box">
            <h3>HRMS</h3>
            <p>MERN Stack</p>
          </div>

          <div className="project-box">
            <h3>E-Commerce</h3>
            <p>React | Express</p>
          </div>

        </div>

      </section>

      {/* Resume */}

      <section className="profile-card">

        <h2>Resume</h2>

        <div className="resume-box">

          <div>

            <h3>Resume.pdf</h3>

            <p>Updated 10 days ago</p>

          </div>

          <button>

            <FaDownload />

            Download

          </button>

        </div>

      </section>

    </div>
  );
};

export default Profile;