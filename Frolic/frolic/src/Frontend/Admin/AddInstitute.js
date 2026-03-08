import React from "react";
import "../css/admin.css";
import{ Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function AddInstitute() {
  const navigate = useNavigate();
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
          <h1 className="page-title">Add New Institute</h1>
          <p className="page-subtitle">
            Register institutes participating in Frolic 2025
          </p>
        </div>
      </section>

      {/* Add Institute Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">

            <div className="card shadow p-4">
              <form>

                {/* Institute Information */}
                <h5 className="fw-bold mb-3 text-primary">
                  Institute Information
                </h5>

                <div className="row g-3">

                  {/* Institute Name */}
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Institute Name"
                      required
                      minLength="3"
                    />
                  </div>

                  {/* Institute Coordinator */}
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Institute Coordinator Name"
                      required
                    />
                  </div>

                  {/* Institute Image */}
                  <div className="col-md-12">
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      required
                    />
                  </div>

                  {/* Institute Description */}
                  <div className="col-md-12">
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Institute Description"
                      required
                      minLength="10"
                    ></textarea>
                  </div>

                </div>

                {/* Buttons */}
                <div className="text-center mt-5">

                  <button
                    type="submit"
                    className="btn btn-primary-custom btn-lg px-5 me-3"
                    onClick={() => {
                      alert("Institute added successfully!");
                      navigate("/admin/institutemanagement"); // Redirect
                    }}
                  >
                    <i className="bi bi-check-circle me-2"></i>
                    Add Institute
                  </button>

                  <Link
                    to="/admin/institutemanagement"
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

export default AddInstitute;