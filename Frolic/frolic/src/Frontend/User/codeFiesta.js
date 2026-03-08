import React from "react";
import "../css/home.css";
import { Link } from "react-router-dom";

function CodeFiesta() {
  return (
    <section className="container my-5">
      <div className="card shadow p-4">

        <h2 className="fw-bold mb-3">Code Fiesta</h2>

        <p className="text-secondary">
          A competitive coding event to test logic, speed, and problem-solving skills.
        </p>

        <hr />

        <div className="row">
          <div className="col-md-6">
            <p><strong>Department:</strong> Computer Engineering</p>
            <p><strong>Location:</strong> Main Auditorium</p>
            <p><strong>Fees:</strong> ₹200</p>
          </div>

          <div className="col-md-6">
            <p><strong>Min Participants:</strong> 2</p>
            <p><strong>Max Participants:</strong> 4</p>
            <p><strong>Prizes:</strong> ₹10,000</p>
          </div>
        </div>

        <div className="text-center mt-4">
          <Link
            to="/creategroup?event=Code%20Fiesta"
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

export default CodeFiesta;