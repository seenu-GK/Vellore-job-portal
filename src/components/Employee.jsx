import React, { useState } from "react";
import "./Employee.css";
import NavEmployee from "../Employee/NavEmployee.jsx";
import { FaSearch, FaMapMarkerAlt, FaBriefcase } from "react-icons/fa";

function Employee() {
const jobs = [
    { id: 1, title: "React Developer", company: "Infosys", location: "Chennai", jobType: "fulltime", salary: 600000, ug: "Any Graduate", pg: "Any Postgraduate" },
    { id: 2, title: "Frontend Developer", company: "TCS", location: "Bangalore", jobType: "fulltime", salary: 550000, ug: "Any Graduate", pg: "Any Postgraduate" },
    { id: 3, title: "UI Developer", company: "Wipro", location: "Hyderabad", jobType: "fulltime", salary: 580000, ug: "B.Sc/BCA", pg: "MCA/M.Sc" },
    { id: 4, title: "Java Developer", company: "HCL", location: "Chennai", jobType: "fulltime", salary: 650000, ug: "B.Tech/BE", pg: "M.Tech/ME" },
    { id: 5, title: "Node.js Developer", company: "Accenture", location: "Pune", jobType: "fulltime", salary: 620000, ug: "B.Tech/BE", pg: "MCA/M.Sc" },
    { id: 6, title: "Full Stack Developer", company: "Cognizant", location: "Chennai", jobType: "fulltime", salary: 700000, ug: "Any Graduate", pg: "Any Postgraduate" },
    { id: 7, title: "Angular Developer", company: "Zoho", location: "Chennai", jobType: "fulltime", salary: 600000, ug: "B.Tech/BE", pg: "M.Tech/ME" },
    { id: 8, title: "Software Engineer", company: "Amazon", location: "Bangalore", jobType: "fulltime", salary: 1200000, ug: "B.Tech/BE", pg: "M.Tech/ME" },
    { id: 9, title: "QA Tester", company: "Capgemini", location: "Hyderabad", jobType: "fulltime", salary: 400000, ug: "Any Graduate", pg: "Any Postgraduate" },
    { id: 10, title: "Manual Tester", company: "Tech Mahindra", location: "Chennai", jobType: "parttime", salary: 300000, ug: "Any Graduate", pg: "Not Required" },
    { id: 11, title: "Automation Tester", company: "Infosys", location: "Pune", jobType: "fulltime", salary: 500000, ug: "B.Tech/BE", pg: "MCA/M.Sc" },
    { id: 12, title: "Backend Developer", company: "TCS", location: "Mumbai", jobType: "fulltime", salary: 650000, ug: "B.Tech/BE", pg: "M.Tech/ME" },
    { id: 13, title: "Python Developer", company: "IBM", location: "Bangalore", jobType: "fulltime", salary: 750000, ug: "B.Tech/BE", pg: "M.Tech/ME" },
    { id: 14, title: "DevOps Engineer", company: "Oracle", location: "Hyderabad", jobType: "fulltime", salary: 900000, ug: "B.Tech/BE", pg: "M.Tech/ME" },
    { id: 15, title: "Cloud Engineer", company: "Google", location: "Bangalore", jobType: "fulltime", salary: 1500000, ug: "B.Tech/BE", pg: "M.Tech/ME" },
    { id: 16, title: "Data Analyst", company: "Deloitte", location: "Chennai", jobType: "fulltime", salary: 550000, ug: "Any Graduate", pg: "MBA/M.Sc" },
    { id: 17, title: "Business Analyst", company: "EY", location: "Mumbai", jobType: "parttime", salary: 500000, ug: "Any Graduate", pg: "MBA" },
    { id: 18, title: "Project Coordinator", company: "Wipro", location: "Pune", jobType: "fulltime", salary: 450000, ug: "Any Graduate", pg: "MBA/PGDM" },
    { id: 19, title: "Web Designer", company: "Zoho", location: "Chennai", jobType: "intern", salary: 250000, ug: "Any Graduate", pg: "Not Required" },
    { id: 20, title: "UI/UX Designer", company: "Adobe", location: "Bangalore", jobType: "fulltime", salary: 800000, ug: "Design Graduate", pg: "Master in Design" },
];

  const [jobTitle, setJobTitle] = useState("");
  const [location, setLocation] = useState("");
  const [filteredJobs, setFilteredJobs] = useState(jobs);

  const handleSearch = () => {
    const results = jobs.filter((job) => {
      const titleMatch = job.title
        .toLowerCase()
        .includes(jobTitle.toLowerCase());

      const locationMatch = job.location
        .toLowerCase()
        .includes(location.toLowerCase());

      return titleMatch && locationMatch;
    });

    setFilteredJobs(results);
  };
  const [selectedJob, setSelectedJob] = useState(jobs[0]);
  return (
    <>
    <NavEmployee/>
    <div className="employee-page">
      <div className="search-box">

  {/* Job Input */}
  <div className="search-item">
    <FaBriefcase className="icon" />
    <input
      type="text"
      placeholder="Job title, Keywords"
      value={jobTitle}
      onChange={(e) => setJobTitle(e.target.value)}
    />
  </div>

  {/* Location Input */}
  <div className="search-item">
    <FaMapMarkerAlt className="icon" />
    <input
      type="text"
      placeholder="City, State"
      value={location}
      onChange={(e) => setLocation(e.target.value)}
    />
  </div>

  {/* Button */}
  <button onClick={handleSearch} className="search-btn">
    <FaSearch /> Find Jobs
  </button>

</div>
     <div className="job-layout">

  {/* Left Side - Job List */}
  <div className="job-list">
    {filteredJobs.map((job) => (
      <div
        key={job.id}
        className="job-card"
        onClick={() => setSelectedJob(job)}
      >
        <h3>{job.title}</h3>
        <p>{job.company}</p>
        <p>{job.location}</p>
      </div>
    ))}
  </div>

  {/* Right Side - Job Details */}
  <div className="job-details">
    {selectedJob ? (
      <>
      <div className="profilehead">
        <div>
           <h2>{selectedJob.title}</h2>

        <p>{selectedJob.company}</p>
        <p>{selectedJob.location}</p>
        <button>Apply</button>
        </div>
       <div>
        <h4>Job Type: {selectedJob.jobType} </h4>
        <h4>Salary: {selectedJob.salary}</h4>
        <h4>Education</h4>
        <h5>UG: {selectedJob.ug}</h5>
        <h5>PG: {selectedJob.pg}</h5>
       </div>
      </div>

      <div className="job-description">
      <h3>job description</h3>

      <h4>Job Summary</h4>
      <p>We are looking for a skilled ReactJS Developer to join our development team. The ideal candidate should have strong experience in building responsive web applications using React.js and modern frontend technologies. </p>

        <h4>Responsibilities</h4>
        <ul>
          <li>Develop responsive and user-friendly web applications using React.js</li>
          <li>Build reusable components and frontend libraries</li>
        </ul>
        
        <h4>Required Skills</h4>

        <ul>
          <li>Strong knowledge of React.js</li>
          <li>Good understanding of JavaScript, ES6+, HTML5, and CSS3</li>
          <li>Experience with Redux, Context API, or state management libraries</li>
        </ul>
      </div>
      
      </>
    ) : (
      <h2>Select a Job</h2>
    )}
  </div>

</div>
    </div>
    </>
  );
}

export default Employee;