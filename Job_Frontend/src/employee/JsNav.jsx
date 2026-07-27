import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

const JsNav = () => {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);

      if (window.innerWidth > 768) {
        setMobileMenu(false);
        setLoginOpen(false);
        setRegisterOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

 const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#ffffff",
    padding: isMobile ? "15px 20px" : "15px 50px",
    borderBottom: "1px solid #e5e5e5",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    flexWrap: "wrap",
  },

  logo: {
    color: "#111",
    fontSize: isMobile ? "24px" : "30px",
    fontWeight: "700",
    textDecoration: "none",
    letterSpacing: "1px",
  },

  menuIcon: {
    display: isMobile ? "block" : "none",
    fontSize: "28px",
    cursor: "pointer",
    color: "#111",
  },

  navMenu: {
    display: isMobile ? (mobileMenu ? "flex" : "none") : "flex",
    flexDirection: isMobile ? "column" : "row",
    alignItems: "center",
    gap: isMobile ? "12px" : "18px",
    width: isMobile ? "100%" : "auto",
    marginTop: isMobile ? "20px" : "0",
  },

  dropdown: {
    position: "relative",
    width: isMobile ? "100%" : "auto",
  },

  button: {
    width: isMobile ? "100%" : "170px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 18px",
    border: "1px solid #dcdcdc",
    borderRadius: "8px",
    background: "#ffffff",
    color: "#111",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all .3s",
  },

  menu: {
    position: isMobile ? "static" : "absolute",
    top: "55px",
    right: 0,
    width: isMobile ? "100%" : "240px",
    background: "#ffffff",
    border: "1px solid #e5e5e5",
    borderRadius: "10px",
    overflow: "hidden",
    marginTop: isMobile ? "8px" : "0",
    boxShadow: isMobile
      ? "none"
      : "0 8px 20px rgba(0,0,0,.08)",
  },

  link: {
    display: "block",
    padding: "14px 18px",
    textDecoration: "none",
    color: "#333",
    fontSize: "15px",
    fontWeight: "500",
    borderBottom: "1px solid #f1f1f1",
    background: "#fff",
    transition: "all .3s",
  },
};

  return (
    <nav style={styles.navbar}>
      <Link to="/" style={styles.logo}>
        Rejuvine Jobs
      </Link>

      <div
        style={styles.menuIcon}
        onClick={() => setMobileMenu(!mobileMenu)}
      >
        {mobileMenu ? <FaTimes /> : <FaBars />}
      </div>

      <div style={styles.navMenu}>
        {/* Login */}
        <div style={styles.dropdown}>
          <button
            style={styles.button}
            onClick={() => {
              setLoginOpen(!loginOpen);
              setRegisterOpen(false);
            }}
          >
            Login <FaChevronDown />
          </button>

          {loginOpen && (
            <div style={styles.menu}>
              <Link
                to="/login"
                style={styles.link}
                onClick={() => {
                  setLoginOpen(false);
                  setMobileMenu(false);
                }}
              >
                Employee Login
              </Link>

              <Link
                to="/recruiter/login"
                style={styles.link}
                onClick={() => {
                  setLoginOpen(false);
                  setMobileMenu(false);
                }}
              >
                Employer Login
              </Link>
            </div>
          )}
        </div>

        {/* Register */}
        <div style={styles.dropdown}>
          <button
            style={styles.button}
            onClick={() => {
              setRegisterOpen(!registerOpen);
              setLoginOpen(false);
            }}
          >
            Register <FaChevronDown />
          </button>

          {registerOpen && (
            <div style={styles.menu}>
              <Link
                to="/registration"
                style={styles.link}
                onClick={() => {
                  setRegisterOpen(false);
                  setMobileMenu(false);
                }}
              >
                Employee Registration
              </Link>

              <Link
                to="/recruiter/registration"
                style={styles.link}
                onClick={() => {
                  setRegisterOpen(false);
                  setMobileMenu(false);
                }}
              >
                Employer Registration
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default JsNav;