import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/AdminNavbar.css";
import { Link } from "react-router-dom";

function AdminNavbar() {
  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"
        rel="stylesheet"
      />

      <nav className="navbar navbar-expand-lg sticky-top">
        <div className="container-fluid">

          {/* Logo */}
          <Link className="navbar-brand" to="/admin/admindashboard">
            <i className="bi bi-fire"></i>
            FROLIC '26 | Admin
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#adminNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse justify-content-end" id="adminNav">
            <ul className="navbar-nav align-items-center gap-2">

              <li className="nav-item">
                <Link className="nav-link active" to="/admin/admindashboard">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/admin/eventmanagement">
                  Events
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/admin/usermanagement">
                  Users
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/admin/institutemanagement">
                  Institutes
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/admin/departmentmanagement">
                  Departments
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/admin/winnermanagement">
                  Winners
                </Link>
              </li>

              {/* Generate Report */}
              <li className="nav-item">
                <button className="btn btn-primary-custom">
                  <i className="bi bi-file-earmark-text me-2"></i>
                  Generate Report
                </button>
              </li>

              {/* Logout */}
              <li className="nav-item">
                <Link className="btn btn-outline-danger" to="/">
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Logout
                </Link>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </>
  );
}

export default AdminNavbar;