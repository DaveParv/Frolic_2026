// EditUser.js
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/admin.css"; // Admin theme CSS
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const EditUser = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const handlesubmit = () => {
    navigate("/admin/usermanagement");
  };

   const [formData, setFormData] = useState({
    u_username: "",
    u_email: "",
    u_role: "",
   });

  useEffect(() => {
    setUsername(localStorage.getItem("user_username") || "");
    setEmail(localStorage.getItem("user_email") || "");
    setRole(localStorage.getItem("user_role") || "");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("User details updated successfully (Demo)");
  };

  return (
    <section className="page-header">
      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-4">
          <h1 className="page-title">EDIT USER</h1>
          <p className="page-subtitle">Update user details</p>
        </div>

        {/* Form Card */}
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card p-4">
              <form onSubmit={handleSubmit}>
                {/* User Information */}
                <h5 className="fw-bold mb-3 text-primary">User Information</h5>

                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
                    required
                  />
                </div>

                <div className="mb-3">
               
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                  />
                </div>

                <div className="mb-3">
                  {/* <label className="form-label">Role</label> */}
                  <select
                    className="form-select"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Select Role"
                  >
                    <option>User</option>
                    <option>Admin</option>
                  </select>
                </div>

                {/* Buttons */}
                <div className="text-center mt-4">
                  <Link
                    to="/admin/usermanagement"
                    className="btn btn-outline-primary-custom btn-lg px-5 me-3"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-primary-custom btn-lg px-5"
                    onClick={handlesubmit}
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditUser;