// EditEvent.js
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/admin.css"; // your custom CSS
import { Link, useNavigate } from "react-router-dom";

const EditEvent = () => {
  const navigate = useNavigate();
  const handlesubmit = () => {
    navigate("/admin/eventmanagement");
  };
  const [formData, setFormData] = useState({
    name: "",
    tagline: "",
    desc: "",
    dept: "",
    location: "",
    min: "",
    max: "",
    groups: "",
    fees: "",
    p1: "",
    p2: "",
    p3: "",
    coord: "",
    student: "",
    phone: "",
    email: "",
  });

  // Prefill form from localStorage
  useEffect(() => {
    setFormData({
      name: localStorage.getItem("event_name") || "",
      tagline: localStorage.getItem("event_tagline") || "",
      desc: localStorage.getItem("event_desc") || "",
      dept: localStorage.getItem("event_dept") || "",
      location: localStorage.getItem("event_location") || "",
      min: localStorage.getItem("event_min") || "",
      max: localStorage.getItem("event_max") || "",
      groups: localStorage.getItem("event_groups") || "",
      fees: localStorage.getItem("event_fees") || "",
      p1: localStorage.getItem("event_p1") || "",
      p2: localStorage.getItem("event_p2") || "",
      p3: localStorage.getItem("event_p3") || "",
      coord: localStorage.getItem("event_coord") || "",
      student: localStorage.getItem("event_student") || "",
      phone: localStorage.getItem("event_phone") || "",
      email: localStorage.getItem("event_email") || "",
    });
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Event updated successfully!");
    navigate("/admin/eventmanagement"); // Redirect
  };

  return (
    <section className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow p-4">
            <h1 className="text-center mb-3">Edit Event</h1>
            <p className="text-center mb-4 text-muted">Update Frolic 2025 event details</p>

            <form onSubmit={handleSubmit}>
              {/* Event Information */}
              <h5 className="fw-bold mb-3 text-primary">Event Information</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    id="name"
                    className="form-control"
                    placeholder="Event Name"
                    required
                    minLength={3}
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    id="tagline"
                    className="form-control"
                    placeholder="Event Tagline"
                    required
                    value={formData.tagline}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-12">
                  <textarea
                    id="desc"
                    className="form-control"
                    rows="3"
                    placeholder="Event Description"
                    required
                    value={formData.desc}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    id="dept"
                    className="form-control"
                    placeholder="Department Name"
                    required
                    value={formData.dept}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    id="location"
                    className="form-control"
                    placeholder="Event Location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <hr className="my-4" />

              {/* Group & Fees */}
              <h5 className="fw-bold mb-3 text-primary">Group & Fees Details</h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <input
                    type="number"
                    id="min"
                    className="form-control"
                    placeholder="Min Participants"
                    min={1}
                    required
                    value={formData.min}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="number"
                    id="max"
                    className="form-control"
                    placeholder="Max Participants"
                    min={1}
                    required
                    value={formData.max}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="number"
                    id="groups"
                    className="form-control"
                    placeholder="Max Groups Allowed"
                    min={1}
                    required
                    value={formData.groups}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="number"
                    id="fees"
                    className="form-control"
                    placeholder="Event Fees (₹)"
                    min={0}
                    required
                    value={formData.fees}
                    onChange={handleChange}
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
                    id="p1"
                    className="form-control"
                    placeholder="First Prize (₹)"
                    min={0}
                    required
                    value={formData.p1}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="number"
                    id="p2"
                    className="form-control"
                    placeholder="Second Prize (₹)"
                    min={0}
                    required
                    value={formData.p2}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="number"
                    id="p3"
                    className="form-control"
                    placeholder="Third Prize (₹)"
                    min={0}
                    required
                    value={formData.p3}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <hr className="my-4" />

              {/* Coordinator Details */}
              <h5 className="fw-bold mb-3 text-primary">Coordinator Details</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    id="coord"
                    className="form-control"
                    placeholder="Faculty Coordinator Name"
                    required
                    value={formData.coord}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    id="student"
                    className="form-control"
                    placeholder="Student Coordinator Name"
                    required
                    value={formData.student}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    id="phone"
                    className="form-control"
                    placeholder="Phone Number"
                    pattern="[0-9]{10}"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    id="email"
                    type="email"
                    className="form-control"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="text-center mt-5">
                <button type="submit" className="btn btn-primary-custom btn-lg px-5 me-3" onClick={handleSubmit}>
                  <i className="bi bi-check-circle me-2"></i>Update Event
                </button>
                <Link to="/admin/eventmanagement" className="btn btn-outline-primary-custom btn-lg px-5">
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

export default EditEvent;