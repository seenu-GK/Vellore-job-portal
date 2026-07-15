import React from "react";
import "./ProfileRecruiter.css";

const ProfileRecruiter = () => {
  // Replace this with data from your backend
  const recruiter = {
    companyName: "Tech Solutions Pvt Ltd",
    email: "hr@techsolutions.com",
    mobile: "9876543210",
    website: "https://www.techsolutions.com",
  };

  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-header">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Company"
          />
          <h2>{recruiter.companyName}</h2>
          <p>Recruiter Profile</p>
        </div>

        <div className="profile-details">

          <div className="detail-box">
            <span>Company Name</span>
            <h4>{recruiter.companyName}</h4>
          </div>

          <div className="detail-box">
            <span>Email</span>
            <h4>{recruiter.email}</h4>
          </div>

          <div className="detail-box">
            <span>Mobile Number</span>
            <h4>{recruiter.mobile}</h4>
          </div>

          <div className="detail-box">
            <span>Website</span>
            <h4>{recruiter.website}</h4>
          </div>

        </div>

        <button className="edit-btn">
          Edit Profile
        </button>

      </div>
    </div>
  );
};

export default ProfileRecruiter;