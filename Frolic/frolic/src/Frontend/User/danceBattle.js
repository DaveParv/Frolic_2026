import React from "react";
import "../css/home.css";
import { Link } from "react-router-dom";

function DanceBattle() {
  return (
    <section className="container my-5">
      <div className="card shadow p-4">

        <h2 className="fw-bold mb-3">Dance Battle</h2>

        <p className="text-secondary">
          Showcase your dance talent in solo or group performance.
        </p>

        <hr />

        <div className="row">
          <div className="col-md-6">
            <p><strong>Department:</strong> Cultural</p>
            <p><strong>Location:</strong> Stage Area</p>
            <p><strong>Fees:</strong> ₹250</p>
          </div>

          <div className="col-md-6">
            <p><strong>Min Participants:</strong> 4</p>
            <p><strong>Max Participants:</strong> 6</p>
            <p><strong>Prizes:</strong> ₹20,000</p>
          </div>
        </div>

        <div className="text-center mt-4">
          <Link
            to="/creategroup?event=Dance%20Battle"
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

export default DanceBattle;