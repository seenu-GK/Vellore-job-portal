import React from "react";
import "./Home.css";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "SLJ Infotech",
    location: "Chennai, India",
    jobType: "Full Time",
    experience: "2 Years",
    salary: "₹4 - ₹6 LPA",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap",
      "REST API",
      "Git & GitHub",
    ],
  },
  {
    id: 2,
    title: "MERN Stack Developer",
    company: "Rejuvine Souls",
    location: "Bangalore, India",
    jobType: "Remote",
    experience: "3 Years",
    salary: "₹6 - ₹8 LPA",
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JWT",
      "REST API",
      "Git",
    ],
  },
  {
    id: 3,
    title: "React Developer",
    company: "Tech Solutions",
    location: "Hyderabad, India",
    jobType: "Hybrid",
    experience: "1 Year",
    salary: "₹3 - ₹5 LPA",
    skills: [
      "React.js",
      "Redux",
      "JavaScript",
      "CSS3",
      "HTML5",
      "Axios",
      "GitHub",
    ],
  },
];

const Home = () => {

  return (
    <>
     <div className="job-search-navbar">

      <div className="search-box">
        <input
          type="text"
          placeholder="Job title, keywords, or company"
        />
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Location"
        />
      </div>

      <div className="search-box">
        <select>
          <option>Experience</option>
          <option>Fresher</option>
          <option>1 Year</option>
          <option>2 Years</option>
          <option>3 Years</option>
          <option>4+ Years</option>
        </select>
      </div>

      <div className="search-box">
        <select>
          <option>Job Type</option>
          <option>Full Time</option>
          <option>Part Time</option>
          <option>Internship</option>
          <option>Remote</option>
        </select>
      </div>

      <button className="search-btn">
        Search Jobs
      </button>

    </div>
    <div className="job-page">
      {jobs.map((job) => (
        <div className="job-card" key={job.id}>
          <div className="job-header">
            <div className="job-content">
              <h1>{job.title}</h1>

              <h3>{job.company}</h3>

              <div className="job-info">
                <span>📍 {job.location}</span>
                <span>💼 {job.jobType}</span>
                <span>🧑‍💻 {job.experience}</span>
                <span>💰 {job.salary}</span>
              </div>

              <hr />

              <h4>Required Skills</h4>

              <ul className="skills-list">
                {job.skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>

            <button className="apply-btn">Apply Now</button>
          </div>
        </div>
      ))}
    </div>
    </>
  );
};

export default Home;