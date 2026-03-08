import React from "react";
import "../css/home.css";
import { Link } from "react-router-dom";

function PosterPresentation() {
  return (
    <section className="container my-5">
      <div className="card shadow p-4">

        <h2 className="fw-bold mb-3">Poster Presentation</h2>

        <p className="text-secondary">
          Present innovative ideas through posters and explanation.
        </p>

        <hr />

        <div className="row">

          <div className="col-md-6">
            <p><strong>Department:</strong> Electrical Engineering</p>
            <p><strong>Location:</strong> Seminar Hall</p>
            <p><strong>Fees:</strong> ₹100</p>
          </div>

          <div className="col-md-6">
            <p><strong>Min Participants:</strong> 1</p>
            <p><strong>Max Participants:</strong> 3</p>
            <p><strong>Prizes:</strong> ₹5,000</p>
          </div>

        </div>

        <div className="text-center mt-4">
          <Link
            to="/creategroup?event=Poster%20Presentation"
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

export default PosterPresentation;