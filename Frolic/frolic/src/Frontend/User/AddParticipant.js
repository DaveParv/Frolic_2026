import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/home.css";
import { useNavigate } from "react-router-dom";

const AddParticipant = () => {

  const location = useLocation();
  const navigate = useNavigate();

  // -----------------------------
  // Read URL parameters
  // -----------------------------
  const params = new URLSearchParams(location.search);
  const eventName = params.get("event");
  const groupName = params.get("group");

  // -----------------------------
  // Event Limits
  // -----------------------------
  const eventLimits = {
    "Code Fiesta": { min: 2, max: 4 },
    "Robo Race": { min: 3, max: 5 },
    "Poster Presentation": { min: 1, max: 2 },
    "Dance Battle": { min: 4, max: 8 }
  };

  const limits = eventLimits[eventName];

  // -----------------------------
  // State
  // -----------------------------
  const [participantCount, setParticipantCount] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    enrollment: "",
    institute: "",
    city: "",
    mobile: "",
    email: "",
    leader: ""
  });

  // -----------------------------
  // Check parameters
  // -----------------------------
  useEffect(() => {
    if (!eventName || !groupName) {
      alert("Invalid access! Please create group again.");
    }

    if (!limits) {
      alert("Invalid event selected.");
    }
  }, []);

  // -----------------------------
  // Handle Input Change
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // -----------------------------
  // Add Participant
  // -----------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    if (participantCount >= limits.max) {
      alert(`For ${eventName}, maximum ${limits.max} participants allowed.`);
      return;
    }

    const newCount = participantCount + 1;
    setParticipantCount(newCount);

    if (newCount < limits.min) {
      alert(
        `Minimum ${limits.min} participants required for ${eventName}. Added: ${newCount}`
      );
    } else {
      alert(`Participant added successfully. Total: ${newCount}`);
    }

    setFormData({
      name: "",
      enrollment: "",
      institute: "",
      city: "",
      mobile: "",
      email: "",
      leader: ""
    });
  };

  // -----------------------------
  // Make Payment
  // -----------------------------
  const handlePayment = () => {

    if (participantCount < limits.min) {
      alert(`Minimum ${limits.min} participants required for payment.`);
      return;
    }

    if (participantCount > limits.max) {
      alert(`Maximum ${limits.max} participants allowed.`);
      return;
    }

    navigate(`/makepayment?event=${encodeURIComponent(eventName)}&group=${encodeURIComponent(groupName)}&count=${participantCount}`);
  };

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <div className="container text-center">
          <h1 className="page-title">Add Participant</h1>
          <p className="page-subtitle">Fill participant details</p>
        </div>
      </section>

      {/* Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card shadow p-4">

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Participant Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Enrollment Number</label>
                  <input
                    type="text"
                    name="enrollment"
                    className="form-control"
                    value={formData.enrollment}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Institute Name</label>
                  <input
                    type="text"
                    name="institute"
                    className="form-control"
                    value={formData.institute}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    name="city"
                    className="form-control"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    pattern="[0-9]{10}"
                    className="form-control"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Is Group Leader</label>
                  <br />

                  <input
                    type="radio"
                    name="leader"
                    value="Yes"
                    onChange={handleChange}
                    required
                  />{" "}
                  Yes

                  <input
                    type="radio"
                    name="leader"
                    value="No"
                    onChange={handleChange}
                    className="ms-3"
                  />{" "}
                  No
                </div>

                <div className="mb-4">
                  <label className="form-label">Group Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={groupName || ""}
                    readOnly
                  />
                </div>

                <div className="d-grid gap-3">

                  <button
                    type="submit"
                    className="btn btn-primary-custom btn-lg"
                  >
                    Add Participant
                  </button>

                  <button
                    type="button"
                    onClick={handlePayment}
                    className="btn btn-outline-primary-custom btn-lg"
                  >
                    Make Payment
                  </button>

                </div>

              </form>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AddParticipant;