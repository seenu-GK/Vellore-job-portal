import React from "react";
import './Homepage.css';
import {
  FaUsers,
  FaBriefcase,
  FaUserCheck,
  FaSearch,
  FaMapMarkerAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

const applicants = [
  {
    id: 1,
    name: "Rahul Kumar",
    role: "MERN Stack Developer",
    location: "Chennai",
    experience: "2 Years",
    email: "rahul@gmail.com",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    image: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: 2,
    name: "Seenu G",
    role: "Frontend Developer",
    location: "Bangalore",
    experience: "1 Year",
    email: "seenu@gmail.com",
    skills: ["React", "JavaScript", "Bootstrap", "CSS"],
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 3,
    name: "Arun",
    role: "React Developer",
    location: "Hyderabad",
    experience: "3 Years",
    email: "arun@gmail.com",
    skills: ["React", "Redux", "Node"],
    image: "https://i.pravatar.cc/150?img=13",
  },
  {
    id: 4,
    name: "Vijay",
    role: "Full Stack Developer",
    location: "Coimbatore",
    experience: "2 Years",
    email: "vijay@gmail.com",
    skills: ["MERN", "JWT", "Express"],
    image: "https://i.pravatar.cc/150?img=14",
  },
  {
    id: 5,
    name: "Priya",
    role: "UI Developer",
    location: "Chennai",
    experience: "2 Years",
    email: "priya@gmail.com",
    skills: ["HTML", "CSS", "React"],
    image: "https://i.pravatar.cc/150?img=15",
  },
  {
    id: 6,
    name: "Karthik",
    role: "Backend Developer",
    location: "Madurai",
    experience: "4 Years",
    email: "karthik@gmail.com",
    skills: ["Node", "MongoDB", "Express"],
    image: "https://i.pravatar.cc/150?img=16",
  },
];

const EmployerHome = () => {
  return (
    <div className="employer-home">

      <div className="dashboard-header">
        <div>
          <h1>Employer Dashboard</h1>
          <p>Welcome back, Rejuvine Souls</p>
        </div>
      </div>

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
          <h2>28</h2>
          <p>Shortlisted</p>
        </div>

        <div className="stat-card">
          <FaClock />
          <h2>9</h2>
          <p>Interviews</p>
        </div>

      </div>

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search applicants..."
        />

      </div>

      <h2 className="section-title">
        Latest Applicants
      </h2>

      <div className="card-container">

        {applicants.map((item) => (

          <div className="candidate-card" key={item.id}>

            <div className="candidate-top">

              <img src={item.image} alt="" />

              <div>

                <h3>{item.name}</h3>

                <p>{item.role}</p>

              </div>

            </div>

            <div className="candidate-info">

              <span>
                <FaMapMarkerAlt />
                {item.location}
              </span>

              <span>
                <FaClock />
                {item.experience}
              </span>

              <span>
                <FaEnvelope />
                {item.email}
              </span>

            </div>

            <div className="skills">

              {item.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}

            </div>

            <button>
              View Profile
            </button>

          </div>

        ))}

      </div>

    </div>
  );
};

export default EmployerHome;