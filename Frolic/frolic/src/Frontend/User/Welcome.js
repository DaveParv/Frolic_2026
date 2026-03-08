import React from "react";
import "../css/index.css";

function Welcome() {
  return (
    <>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"></link>
    <div className="welcome-wrapper">
      <div className="welcome-card">

        {/* Logo */}
        <div className="frolic-logo">
          <i className="bi bi-fire"></i>
        </div>

        {/* Title */}
        <h1 className="welcome-title">FROLIC 2026</h1>

        <p className="welcome-subtitle">
          Annual Technical & Cultural Fest
        </p>

        {/* Buttons */}
        <div className="d-grid gap-3">

          <a href="/login" className="btn btn-auth">
            <i className="bi bi-box-arrow-in-right me-1"></i>
            Login
          </a>

          <a href="/register" className="btn btn-auth">
            <i className="bi bi-person-plus me-1"></i>
            Register
          </a>

        </div>

      </div>
    </div>
    </>
  );
}

export default Welcome;