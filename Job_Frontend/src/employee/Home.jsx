import React from "react";
import "./Home.css";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaMoneyBillWave,
} from "react-icons/fa";
import { BsBookmark } from "react-icons/bs";

const jobs = [
  {
    id: 1,
    title: "MERN Stack Developer",
    company: "Infosys Technologies",
    location: "Chennai",
    experience: "2 Years",
    salary: "₹6 - ₹8 LPA",
    type: "Full Time • Actively Hiring",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    posted: "2 days ago",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
  },
  {
    id: 2,
    title: "React Developer",
    company: "TCS",
    location: "Bangalore",
    experience: "1-3 Years",
    salary: "₹5 - ₹7 LPA",
    type: "Hybrid",
    skills: ["React", "Redux", "JavaScript"],
    posted: "Today",
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
  },
  {
    id: 3,
    title: "Node.js Developer",
    company: "Wipro",
    location: "Hyderabad",
    experience: "2+ Years",
    salary: "₹7 - ₹9 LPA",
    type: "Remote",
    skills: ["Node.js", "Express", "MongoDB"],
    posted: "1 day ago",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg",
  },
  {
    id: 4,
    title: "Frontend Developer",
    company: "Zoho",
    location: "Chennai",
    experience: "1 Year",
    salary: "₹5 LPA",
    type: "Full Time",
    skills: ["React", "HTML", "CSS"],
    posted: "3 days ago",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/30/ZOHO_logo_2023.svg",
  },
  {
    id: 5,
    title: "Java Full Stack",
    company: "Accenture",
    location: "Pune",
    experience: "3 Years",
    salary: "₹8 - ₹10 LPA",
    type: "Hybrid",
    skills: ["Java", "Spring Boot", "React"],
    posted: "Today",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg",
  },
  {
    id: 6,
    title: "Python Developer",
    company: "Cognizant",
    location: "Coimbatore",
    experience: "2 Years",
    salary: "₹6 LPA",
    type: "Remote",
    skills: ["Python", "Django", "SQL"],
    posted: "Yesterday",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/43/Cognizant_logo_2022.svg",
  },
  {
    id: 7,
    title: "UI Developer",
    company: "HCL",
    location: "Noida",
    experience: "2 Years",
    salary: "₹6 LPA",
    type: "Full Time",
    skills: ["React", "Tailwind", "CSS"],
    posted: "5 days ago",
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/HCLTech-new-logo.svg",
  },
  {
    id: 8,
    title: "Backend Developer",
    company: "Capgemini",
    location: "Mumbai",
    experience: "2+ Years",
    salary: "₹7 LPA",
    type: "Remote",
    skills: ["Node.js", "MongoDB", "JWT"],
    posted: "Today",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Capgemini_201x_logo.svg",
  },
  {
    id: 9,
    title: "Angular Developer",
    company: "Tech Mahindra",
    location: "Pune",
    experience: "2 Years",
    salary: "₹6 LPA",
    type: "Hybrid",
    skills: ["Angular", "TypeScript"],
    posted: "4 days ago",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/55/Tech_Mahindra_New_Logo.svg",
  },
  {
    id: 10,
    title: "Software Engineer",
    company: "IBM",
    location: "Bangalore",
    experience: "3 Years",
    salary: "₹10 LPA",
    type: "Full Time",
    skills: ["Java", "React", "AWS"],
    posted: "Today",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  },
];

const Home = () => {
  return (
    <div className="home">
      {/* <h2 className="title">Latest Jobs</h2> */}

      <div className="jobs-grid">
        {jobs.map((job) => (
          <div className="job-card" key={job.id}>
            <div className="job-header">
              <div className="company-info">
                <img src={job.logo} alt={job.company} />

                <div>
                  <h3>{job.title}</h3>
                  <p>{job.company}</p>
                </div>
              </div>

              <BsBookmark className="bookmark" />
            </div>

            <div className="job-details">
              <span><FaMapMarkerAlt /> {job.location}</span>
              <span><FaBriefcase /> {job.experience}</span>
              <span><FaMoneyBillWave /> {job.salary}</span>
            </div>

            <p className="job-type">{job.type}</p>

            <div className="skills">
              {job.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>

            <div className="footer">
              <span className="posted">Posted {job.posted}</span>
              <button className="apply-btn">Apply</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;