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
      background: "#fff",
      padding: "15px 40px",
      borderBottom: "1px solid #e5e7eb",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      flexWrap: "wrap",
    },

    logo: {
      color: "#111827",
      fontSize: "28px",
      fontWeight: "700",
      textDecoration: "none",
      letterSpacing: "1px",
    },

    menuIcon: {
      display: isMobile ? "block" : "none",
      fontSize: "28px",
      color: "#111827",
      cursor: "pointer",
    },

    navMenu: {
      display: isMobile
        ? mobileMenu
          ? "flex"
          : "none"
        : "flex",
      flexDirection: isMobile ? "column" : "row",
      width: isMobile ? "100%" : "auto",
      gap: "15px",
      alignItems: "center",
      marginTop: isMobile ? "20px" : "0",
    },

    dropdown: {
      position: "relative",
      width: isMobile ? "100%" : "auto",
    },

    button: {
      width: isMobile ? "100%" : "auto",
      background: "#fff",
      color: "#111827",
      border: "1px solid #d1d5db",
      padding: "10px 18px",
      borderRadius: "8px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "8px",
      fontSize: "15px",
      fontWeight: "600",
      transition: "0.3s",
    },

    menu: {
      position: isMobile ? "static" : "absolute",
      top: "55px",
      right: 0,
      width: isMobile ? "100%" : "230px",
      background: "#fff",
      borderRadius: "8px",
      border: "1px solid #e5e7eb",
      boxShadow: isMobile
        ? "none"
        : "0 8px 20px rgba(0,0,0,.12)",
      overflow: "hidden",
      marginTop: isMobile ? "8px" : "0",
    },

    link: {
      display: "block",
      padding: "14px 18px",
      color: "#111827",
      textDecoration: "none",
      fontWeight: "500",
      borderBottom: "1px solid #f3f4f6",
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