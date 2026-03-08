import React from "react";
import "../css/admin.css";
// import { useNavigate } from "react-router-dom";
import { Link,useNavigate } from "react-router-dom";


function AddWinner() {
  const navigate = useNavigate();
  // const navigate = usenavigate();
  const handlesubmit = () => {
    alert("Winner added successfully!");
    navigate("/admin/winnermanagement");
    // Here you would typically handle form submission, e.g., send data to the server
  };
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
          <h1 className="page-title">Add Event Winner</h1>
          <p className="page-subtitle">
            Declare winners for Frolic 2026 events
          </p>
        </div>
      </section>

      {/* Add Winner Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-7">

            <div className="card shadow p-4">
              <form>

                {/* Winner Details */}
                <h5 className="fw-bold mb-3 text-primary">
                  Winner Details
                </h5>

                <div className="row g-3">

                  {/* Winner Name */}
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Winner Name"
                      required
                      minLength="3"
                    />
                  </div>

                  {/* Group Name */}
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Group Name"
                      required
                    />
                  </div>

                  {/* Event Name */}
                  <div className="col-md-12">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Event Name"
                      required
                    />
                  </div>

                  {/* Position */}
                  <div className="col-md-6">
                    <select className="form-select" required>
                      <option value="">Select Position</option>
                      <option value="1">1st Position</option>
                      <option value="2">2nd Position</option>
                      <option value="3">3rd Position</option>
                    </select>
                  </div>

                </div>

                {/* Buttons */}
                <div className="text-center mt-5">

                  <button
                    type="submit"
                    className="btn btn-primary-custom btn-lg px-5 me-3"
                    onClick={handlesubmit}
                  >
                    <i className="bi bi-trophy me-2"></i>
                    Add Winner
                  </button>

                  <Link
                    to="/admin/winnermanagement"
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

export default AddWinner;