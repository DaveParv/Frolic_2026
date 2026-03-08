import React from "react";
import "../css/home.css";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

function Dashboard() {
return ( <>
{/* <Navbar /> */}
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"></link>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet"></link>
<section className="hero-section"> <div className="container">

    {/* Main Title */}
    <div className="text-center mb-5">
      <h1 className="hero-title">FROLIC 2026</h1>

      <p className="hero-subtitle mx-auto">
        Manage events, track participants, and coordinate effortlessly.
        The professional platform built for Frolic organizers.
      </p>
    </div>

    {/* Action Buttons */}
    <div className="text-center mb-5">
      <Link to="/dashboard" className="btn btn-primary-custom btn-lg me-3 mb-3 px-5 dashboard-btn">
        <i className="bi bi-speedometer2 me-2"></i> Dashboard
      </Link>

      <Link to="/events" className="btn btn-primary-custom btn-lg mb-3 px-5 events-btn">
        <i className="bi bi-calendar2-event me-2"></i> View Events
      </Link>
    </div>

    {/* Stats Cards */}
    <div className="row g-4">

      <div className="col-lg-3 col-md-6">
        <div className="stat-card">
          <div className="stat-icon">
            <i className="bi bi-trophy"></i>
          </div>
          <div className="stat-number">50+</div>
          <div className="stat-label">Events</div>
          <div className="stat-description">Technical & Cultural</div>
        </div>
      </div>

      <div className="col-lg-3 col-md-6">
        <div className="stat-card">
          <div className="stat-icon">
            <i className="bi bi-people"></i>
          </div>
          <div className="stat-number">10K+</div>
          <div className="stat-label">Participants</div>
          <div className="stat-description">Registered Users</div>
        </div>
      </div>

      <div className="col-lg-3 col-md-6">
        <div className="stat-card">
          <div className="stat-icon">
            <i className="bi bi-building"></i>
          </div>
          <div className="stat-number">100+</div>
          <div className="stat-label">Institutes</div>
          <div className="stat-description">Participating Colleges</div>
        </div>
      </div>

      <div className="col-lg-3 col-md-6">
        <div className="stat-card">
          <div className="stat-icon">
            <i className="bi bi-award"></i>
          </div>
          <div className="stat-number">₹50K</div>
          <div className="stat-label">Prizes</div>
          <div className="stat-description">Cash Rewards</div>
        </div>
      </div>

    </div>

  </div>
</section>
</>
);
}

export default Dashboard;
