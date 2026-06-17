import { Link } from "react-router-dom";
import "./EmployerNavbar.css";

function EmployerNavbar() {
  return (
    <nav className="employer-navbar">
      <div className="logo">
        Rejuvine Souls
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/employer/post">Post Jobs</Link>
        </li>

        <li>
          <Link to="/employer/jobs">Jobs</Link>
        </li>

        <li>
          <Link to="/employer/profile">Profile</Link>
        </li>
      </ul>
    </nav>
  );
}

export default EmployerNavbar;