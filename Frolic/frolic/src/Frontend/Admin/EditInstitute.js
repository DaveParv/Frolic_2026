// EditInstitute.js
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/admin.css"; // your custom CSS
import { useNavigate,Link } from "react-router-dom";

const EditInstitute = () => {
  const navigate = useNavigate();
  const [instName, setInstName] = useState("");
  const [instCoordinator, setInstCoordinator] = useState("");
  const [instDescription, setInstDescription] = useState("");
  const [instImage, setInstImage] = useState(null);

  const handlesubmit = () => {
    navigate("/admin/institutemanagement"); // Redirect
  };

  // Prefill form fields from localStorage
  useEffect(() => {
    setInstName(localStorage.getItem("inst_name") || "");
    setInstCoordinator(localStorage.getItem("inst_coordinator") || "");
    setInstDescription(localStorage.getItem("inst_description") || "");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add API submission logic here
    alert("Institute updated successfully!");
    navigate("/admin/institutemanagement"); // Redirect
  };

  return (
    <section className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow p-4">
            <h1 className="text-center mb-3">Edit Institute</h1>
            <p className="text-center mb-4 text-muted">
              Update institute information for Frolic 2026
            </p>

            <form onSubmit={handleSubmit}>
              <h5 className="fw-bold mb-3 text-primary">Institute Information</h5>

              <div className="row g-3">
                <div className="col-md-12">
                  <input
                    type="text"
                    id="instName"
                    className="form-control"
                    placeholder="Institute Name"
                    required
                    minLength={3}
                    value={instName}
                    onChange={(e) => setInstName(e.target.value)}
                  />
                </div>

                <div className="col-md-12">
                  <input
                    type="text"
                    id="instCoordinator"
                    className="form-control"
                    placeholder="Coordinator Name"
                    required
                    value={instCoordinator}
                    onChange={(e) => setInstCoordinator(e.target.value)}
                  />
                </div>

                <div className="col-md-12">
                  <textarea
                    id="instDescription"
                    className="form-control"
                    rows={4}
                    placeholder="Institute Description"
                    required
                    minLength={10}
                    value={instDescription}
                    onChange={(e) => setInstDescription(e.target.value)}
                  />
                </div>

                <div className="col-md-12">
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={(e) => setInstImage(e.target.files[0])}
                  />
                  <small className="text-muted">
                    Leave blank to keep existing image
                  </small>
                </div>
              </div>

              <div className="text-center mt-5">
                <button type="submit" className="btn btn-primary-custom btn-lg px-5 me-3" onClick={handlesubmit}>
                  <i className="bi bi-check-circle me-2"></i>Update Institute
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
  );
};

export default EditInstitute;