import React from "react";
import "../css/home.css";
import { Link } from "react-router-dom";

function RoboRace() {
  return (
    <section className="container my-5">
      <div className="card shadow p-4">

        <h2 className="fw-bold mb-3">Robo Race</h2>

        <p className="text-secondary">
          Design and race your robot on a challenging track.
        </p>

        <hr />

        <div className="row">

          <div className="col-md-6">
            <p><strong>Department:</strong> Mechanical Engineering</p>
            <p><strong>Location:</strong> Open Ground</p>
            <p><strong>Fees:</strong> ₹300</p>
          </div>

          <div className="col-md-6">
            <p><strong>Min Participants:</strong> 2</p>
            <p><strong>Max Participants:</strong> 4</p>
            <p><strong>Prizes:</strong> ₹15,000</p>
          </div>

        </div>

        <div className="text-center mt-4">
          <Link
            to="/creategroup?event=Robo%20Race"
            className="btn btn-primary-custom btn-lg"
          >
            <i className="bi bi-people me-2"></i>
            Create Group
          </Link>
        </div>

      </div>
    </section>
  );
}

export default RoboRace;