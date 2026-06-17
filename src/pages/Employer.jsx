import React, { useState } from "react";
import "./Employer.css";
import NavbarEmployer from '../Employer/NavbarEmployer.jsx'

function Employer() {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "React Developer",
      company: "Infosys",
      location: "Chennai",
    },
    {
      id: 2,
      title: "Frontend Developer",
      company: "TCS",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "Node.js Developer",
      company: "Wipro",
      location: "Hyderabad",
    },
    {
      id: 4,
      title: "QA Tester",
      company: "HCL",
      location: "Pune",
    },
    {
      id: 5,
      title: "UI Designer",
      company: "Zoho",
      location: "Chennai",
    },
  ]);

  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");

  const createJob = () => {
    if (!jobTitle || !company || !location) {
      alert("Please fill all fields");
      return;
    }

    const newJob = {
      id: Date.now(),
      title: jobTitle,
      company,
      location,
    };

    setJobs([...jobs, newJob]);

    setJobTitle("");
    setCompany("");
    setLocation("");
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <>
     <NavbarEmployer/>
   
    <div className="employer-container">
      <h1>Employer Dashboard</h1>

      <div className="job-form">
        <input
          type="text"
          placeholder="Job Title"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button onClick={createJob}>
          Create Job
        </button>
      </div>

      <div className="jobs-grid">
        {jobs.map((job) => (
          <div className="job-card" key={job.id}>
            <h3>{job.title}</h3>

            <p>
              <strong>Company:</strong> {job.company}
            </p>

            <p>
              <strong>Location:</strong> {job.location}
            </p>

            <button
              className="delete-btn"
              onClick={() => deleteJob(job.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
     </>
  );
}

export default Employer;