import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/admin.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function AddDepartment() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Department Added Successfully!");
    navigate("/admin/departmentmanagement");
  };

  return (
    <>

      {/* Bootstrap Icons via link tag */}
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"
      />

      {/* Page Header */}
      <section className="page-header">
        <div className="container text-center">
          <h1 className="page-title">Add New Department</h1>
          <p className="page-subtitle">
            Create and manage departments for Frolic 2025
          </p>
        </div>
      </section>

      {/* Add Department Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">

            <div className="card shadow p-4">

              <form onSubmit={handleSubmit}>

                {/* Department Info */}
                <h5 className="fw-bold mb-3 text-primary">
                  Department Information
                </h5>

                <div className="row g-3">

                  {/* Department Name */}
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Department Name"
                      required
                      minLength="3"
                    />
                  </div>

                  {/* Institute Name */}
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Institute Name"
                      required
                    />
                  </div>

                  {/* Department Image */}
                  <div className="col-md-12">
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      required
                    />
                  </div>

                  {/* Department Description */}
                  <div className="col-md-12">
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Department Description"
                      required
                      minLength="10"
                    ></textarea>
                  </div>

                  {/* Coordinator Name */}
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Department Coordinator Name"
                      required
                    />
                  </div>

                </div>

                {/* Buttons */}
                <div className="text-center mt-5">

                  <button
                    type="submit"
                    className="btn btn-primary-custom btn-lg px-5 me-3"
                  >
                    <i className="bi bi-plus-circle me-2"></i>
                    Add Department
                  </button>

                  <Link to="/admin/departmentmanagement"
                    className="btn btn-outline-primary-custom btn-lg px-5"
                  >
                    <i className="bi bi-x-circle me-2"></i>
                    Cancel
                  </Link>

                </div>

              </form>

            </div>

          </div>
        </div>
      </section>

    </>
  );
}

export default AddDepartment;