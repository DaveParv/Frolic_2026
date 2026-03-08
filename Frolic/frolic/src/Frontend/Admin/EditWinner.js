// EditWinner.js
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/admin.css"; // Admin theme CSS
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const EditWinner = () => {
  const [group, setGroup] = useState("");
  const [eventName, setEventName] = useState("");
  const [position, setPosition] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    setGroup(localStorage.getItem("winner_group") || "");
    setEventName(localStorage.getItem("winner_event") || "");
    setPosition(localStorage.getItem("winner_position") || "");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Winner updated successfully!");
    navigate("/admin/winnermanagement");
  };

  return (
    <section className="page-header">
      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-4">
          <h1 className="page-title">Edit Winner</h1>
          <p className="page-subtitle">Update winner details</p>
        </div>

        {/* Form Card */}
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="card p-4">
              <form onSubmit={handleSubmit}>
                <h5 className="fw-bold mb-3 text-primary">Winner Details</h5>

                <div className="row g-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Group Name"
                      value={group}
                      onChange={(e) => setGroup(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Event Name"
                      value={eventName}
                      onChange={(e) => setEventName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select"
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                      required
                    >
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
                    onClick={handleSubmit}
                  >
                    <i className="bi bi-check-circle me-2"></i>Update Winner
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
      </div>
    </section>
  );
};

export default EditWinner;