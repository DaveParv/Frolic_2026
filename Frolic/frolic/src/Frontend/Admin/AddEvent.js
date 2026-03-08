import React from "react";
import "../css/admin.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function AddEvent() {
  const navigate = useNavigate();
  const handlesubmit = () => {
    navigate("/admin/eventmanagement");
  }
  return (
    <div>

      {/* Bootstrap Icons */}
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"
        rel="stylesheet"
      />

      {/* Page Header */}
      <section className="page-header">
        <div className="container text-center">
          <h1 className="page-title">Add New Event</h1>
          <p className="page-subtitle">Create and manage Frolic 2025 events</p>
        </div>
      </section>

      {/* Add Event Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">

            <div className="card shadow p-4">
              <form>

                {/* Event Information */}
                <h5 className="fw-bold mb-3 text-primary">Event Information</h5>

                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Event Name"
                      required
                      minLength="3"
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Event Tagline"
                      required
                    />
                  </div>

                  <div className="col-md-12">
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Event Description"
                      required
                    ></textarea>
                  </div>

                  <div className="col-md-6">
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Event Location"
                      required
                    />
                  </div>

                </div>

                <hr className="my-4" />

                {/* Group & Fees Details */}
                <h5 className="fw-bold mb-3 text-primary">
                  Group & Fees Details
                </h5>

                <div className="row g-3">

                  <div className="col-md-4">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Min Participants"
                      min="1"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Max Participants"
                      min="1"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Max Groups Allowed"
                      min="1"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Event Fees (₹)"
                      min="0"
                      required
                    />
                  </div>

                </div>

                <hr className="my-4" />

                {/* Prize Details */}
                <h5 className="fw-bold mb-3 text-primary">Prize Details</h5>

                <div className="row g-3">

                  <div className="col-md-4">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="First Prize (₹)"
                      min="0"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Second Prize (₹)"
                      min="0"
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Third Prize (₹)"
                      min="0"
                      required
                    />
                  </div>

                </div>

                <hr className="my-4" />

                {/* Coordinator Details */}
                <h5 className="fw-bold mb-3 text-primary">
                  Coordinator Details
                </h5>

                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Department Name"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Event Coordinator Name"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Student Coordinator Name"
                      required
                    />
                  </div>

                  <div className="col-md-3">
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Phone Number"
                      pattern="[0-9]{10}"
                      required
                    />
                  </div>

                  <div className="col-md-3">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email Address"
                      required
                    />
                  </div>

                </div>

                {/* Buttons */}
                <div className="text-center mt-5">

                  <button
                    type="submit"
                    className="btn btn-primary-custom btn-lg px-5 me-3"
                    onClick={handlesubmit}
                  >
                    <i className="bi bi-check-circle me-2"></i>
                    Add Event
                  </button>

                  <Link to="/admin/eventmanagement"
                    className="btn btn-outline-primary-custom btn-lg px-5"
                  >
                    Cancel
                  </Link>
                  
                </div>

              </form>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default AddEvent;