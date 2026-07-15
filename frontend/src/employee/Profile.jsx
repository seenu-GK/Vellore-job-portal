import { useEffect, useState } from "react";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaWallet,
  FaPhoneAlt,
  FaEnvelope,
  FaCalendarAlt,
  FaPen,
  FaCheckCircle,
  FaTimes 
} from "react-icons/fa";

import "./Profile.css";
import axios from 'axios';


const Profile = () => {
  useEffect(() => {
    apiProfileData();
  getProfile();

}, []);

  const employeeId=localStorage.getItem('id')

   const [profile, setProfile] = useState([]);

  const apiProfileData=async()=>{
    try{
      const response=await axios.get('http://localhost:3000/api/profile')
      setProfile(response.data)
      setProfileData(response.data[0])
    }catch(err){
      console.log(err.message)
    }
    
  }
  const [activeModal, setActiveModal] = useState("");

  const [profileData, setProfileData] = useState({});

const handleChange = (e) => {
  const { name, value } = e.target;

  setProfileData((prev) => ({
    ...prev,
    [name]: name === "skills"
      ? value.split(",").map(skill => skill.trim())
      : value,
  }));
};



const [profileExists,setProfileExists]=useState(false)
const getProfile =async()=>{
  try{
    const response=await axios.get(`http://localhost:3000/api/profile/${employeeId}`)

    return true
  }catch(err){
    return false
    console.log(err.response.data.message)
  }
  
}

const updateData=async(id)=>{
   const exists =await getProfile()
  if(exists){
    try{
    const response= await axios.patch(`http://localhost:3000/api/editprofile/${id}`,profile)
    console.log(response.data.message)
    console.log("update the user")
    }catch(err){
      console.log(err.response.data.message)
    }
  }else{
    try{
      const response=await axios.post('http://localhost:3000/api/profile',profileData)
      console.log(response.data.message)
      setActiveModal("")
    }catch(err){
      console.log(err.response.data.message)
    }
  }
  setActiveModal("")
}
  return (
    <>
   
    <div className="hs-profile-page">

      {/* ================= PROFILE CARD ================= */}

      <div className="hs-profile-card">

        {/* Left Section */}

        <div className="hs-profile-left">

          <div className="hs-profile-image-wrapper">

            <img
              src="https://i.pravatar.cc/300?img=12"
              alt="Employee"
              className="hs-profile-image"
            />

          </div>

        </div>

        {/* Right Section */}

        <div className="hs-profile-right">

          <div className="hs-profile-top">

            <div>

              <div className="hs-profile-name-row">

                <h1 className="hs-profile-name">
                  {profileData.name}
                </h1>

                <FaPen onClick={() => setActiveModal("profile")} className="hs-profile-edit" />

              </div>

              <h3 className="hs-profile-role">
                {profileData.role}
              </h3>

              <p className="hs-profile-company">
                at
                <span> {profileData.company}</span>
                <br/>
                <span> {profileData.employeeId}</span>
              </p>

            </div>
            <div className="hs-profile-divider"></div>
            <div className="hs-profile-column">

              <div className="hs-profile-item">

                <FaMapMarkerAlt />

                <span>
                  {profileData.location}
                </span>

              </div>

              <div className="hs-profile-item">

                <FaBriefcase />

                <span>
                  {profileData.experience}
                </span>

              </div>

              <div className="hs-profile-item">

                <FaWallet />

                <span>
                  {profileData.expectedCTC}
                </span>

              </div>

            </div>
            <div className="hs-profile-divider"></div>
            <div className="hs-profile-column">

              <div className="hs-profile-item">

                <FaPhoneAlt />

                <span>
                  {profileData.phone}
                </span>

                <FaCheckCircle className="hs-profile-verified" />

              </div>

              <div className="hs-profile-item">

                <FaEnvelope />

                <span>
                  {profileData.email}
                </span>

                <FaCheckCircle className="hs-profile-verified" />

              </div>

              <div className="hs-profile-item">

                <FaCalendarAlt />

                <span>
                  {profileData.noticePeriod}
                </span>

              </div>

            </div>
          </div>

          <div className="hs-profile-line"></div>

        </div>

      </div>
      {activeModal === "profile" && (
    <div className="hs-edit-overlay">

      <div className="hs-edit-popup">

        <div className="hs-edit-header">
  <h2 className="hs-edit-title">Edit Profile</h2>

  <FaTimes
    className="hs-close-icon"
    onClick={() => setActiveModal("")}
  />
</div>

        <div className="hs-edit-image">

          <label className="hs-edit-label">Profile Photo</label>

          <input
            type="file"
            className="hs-edit-file"
          />

        </div>

        <div className="hs-edit-grid">

          <div className="hs-edit-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="hs-edit-input"
              name="name"
              value={profileData.name}
              onChange={handleChange}
            />
          </div>

          <div className="hs-edit-group">
            <label>Role</label>
            <input
              type="text"
              placeholder="Enter your role"
              className="hs-edit-input"
              name="role"
              value={profileData.role}
              onChange={handleChange}
            />
          </div>

          <div className="hs-edit-group">
            <label>Company</label>
            <input
              type="text"
              placeholder="Enter your company"
              className="hs-edit-input"
              name="company"
              value={profileData.company}
              onChange={handleChange}
            />
          </div>

          <div className="hs-edit-group">
            <label>Location</label>
            <input
              type="text"
              placeholder="Enter your location"
              className="hs-edit-input"
              name="location"
              value={profileData.location}
              onChange={handleChange}
            />
          </div>

          <div className="hs-edit-group">
            <label>Experience</label>
            <input
              type="text"
              placeholder="Enter your experience"
              className="hs-edit-input"
              name="experience"
              value={profileData.experience}
              onChange={handleChange}
            />
          </div>

          <div className="hs-edit-group">
            <label>Expected Salary</label>
            <input
              type="text"
              placeholder="Enter expected salary"
              className="hs-edit-input"
              name="expectedCTC"
              value={profileData.expectedCTC}
              onChange={handleChange}
            />
          </div>

          <div className="hs-edit-group">
            <label>Mobile Number</label>
            <input
              type="text"
              placeholder="Enter mobile number"
              className="hs-edit-input"
              name="phone"
              value={profileData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="hs-edit-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter email"
              className="hs-edit-input"
              name="email"
              value={profileData.email}
              onChange={handleChange}
            />
          </div>

          <div className="hs-edit-group">
            <label>Notice Period</label>
            <input
              type="text"
              placeholder="Enter notice period"
              className="hs-edit-input"
              name="noticePeriod"
              value={profileData.noticePeriod}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="hs-edit-buttons">

          <button onClick={()=>updateData(profileData._id)} className="hs-save-btn">
            Save
          </button>
        </div>

      </div>

    </div>
  )
}
      {/* ================= RESUME HEADLINE ================= */}
      {activeModal === 'summary' && (
    <div className="hs-edit-overlay">
      
      <div className="hs-edit-popup">
        <FaTimes
    className="hs-close-icon"
    onClick={() => setActiveModal("")}
  />

  <h4 className="hs-edit-title">Summary</h4>
         <div className="hs-edit-group">
            <input
              type="text"
              placeholder="Enter your name"
              className="hs-edit-input"
              name="resumeHeadline"
              value={profileData.resumeHeadline}
              onChange={handleChange}
            />
          </div>
          <br/>
          <button onClick={()=>updateData(profileData._id)} className="hs-save-btn">
            Save
          </button>
      </div>
      
      </div>)}
      <div className="hs-card">

        <div className="hs-card-header">

          <h2>
            Summary
          </h2>

          <FaPen onClick={() => setActiveModal("summary")} className="hs-profile-edit" />

        </div>

        <p className="hs-resume-text">

          {profileData.resumeHeadline}

        </p>

      </div>

      {/* ================= KEY SKILLS ================= */}
      
       {activeModal ==='skills' && (
    <div className="hs-edit-overlay">

      <div className="hs-edit-popup">
        <FaTimes
    className="hs-close-icon"
    onClick={() => setActiveModal("")}
  />

  <h2 className="hs-edit-title">Skills</h2>
         <div className="hs-edit-group">
     
            <input
              type="text"
              placeholder="Enter your name"
              className="hs-edit-input"
              name="skills"
              value={profileData.skills}
              onChange={handleChange}
            />
          </div>
           <br/>
          <button onClick={()=>updateData(profileData._id)} className="hs-save-btn">
            Save
          </button>
      </div>
      </div>)}
      <div className="hs-card">

        <div className="hs-card-header">

          <h2>Key Skills</h2>

          <FaPen onClick={()=>setActiveModal("skills")} className="hs-profile-edit" />

        </div>
          <div className="hs-skill-container">
  {(Array.isArray(profileData.skills)
    ? profileData.skills
    : (profileData.skills || "").split(",")
  ).map((course, index) => (
    <div key={index}>
      <span className="hs-skill">{course.trim()}</span>
    </div>
  ))}
</div>
      </div>

      {/* ================= EDUCATION ================= */}
      { activeModal=== 'education' && (
    <div className="hs-edit-overlay">

      <div className="hs-edit-popup">
        <FaTimes
    className="hs-close-icon"
    onClick={() => setActiveModal("")}
  />

  <h2 className="hs-edit-title">Education</h2>
         <div className="hs-edit-group">
            <label>Summary</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="hs-edit-input"
              name="education"
              value={profileData.education}
              onChange={handleChange}
            />

             <label>University</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="hs-edit-input"
              name="university"
              value={profileData.university}
              onChange={handleChange}
            />

             <label>Year</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="hs-edit-input"
              name="year"
              value={profileData.year}
              onChange={handleChange}
            />

             <label>Type</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="hs-edit-input"
              name="time"
              value={profileData.time}
              onChange={handleChange}
            />
          </div>
           <br/>
          <button onClick={()=>updateData(profileData._id)} className="hs-save-btn">
            Save
          </button>
      </div>
      </div>)}
      <div className="hs-card">

        <div className="hs-card-header">

          <h2>Education</h2>

          <button className="hs-add-btn">
            Add education
          </button>

        </div>

        <div className="hs-education-item">

          <div className="hs-education-top">

            <div>

              <h3>
                {profileData.education}
              </h3>

              <p>
                {profileData.university}
              </p>

              <small>
                {profileData.year} | {profileData.time}
              </small>

            </div>

            <FaPen onClick={()=>setActiveModal("education")} className="hs-profile-edit" />

          </div>

        </div>
      </div>

    </div>

   
    </>  );
};

export default Profile;