import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/register.css";
import { useNavigate } from "react-router-dom";

function Register() {

  const [role, setRole] = useState("user");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (value) => {
    setPassword(value);

    const minLength = value.length >= 6;
    const hasUpper = /[A-Z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[@$!%*?&]/.test(value);

    if (minLength && hasUpper && hasNumber && hasSpecial) {
      setPasswordError(false);
      return true;
    } else {
      setPasswordError(true);
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validatePassword(password)) {
      return;
    }

    alert("Registration Successful");

    // redirect to login page
    navigate("/login");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        {/* Logo */}
        <div className="frolic-logo">
          <i className="bi bi-fire"></i>
        </div>

        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Register for Frolic 2025</p>

        <form onSubmit={handleSubmit}>

          {/* Role */}
          <div className="mb-4">
            <label className="form-label">Register As</label>

            <div className="d-flex gap-4 mt-1">

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="role"
                  value="user"
                  checked={role === "user"}
                  onChange={(e) => setRole(e.target.value)}
                />

                <label className="form-check-label">
                  User
                </label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="role"
                  value="admin"
                  checked={role === "admin"}
                  onChange={(e) => setRole(e.target.value)}
                />

                <label className="form-check-label">
                  Admin
                </label>
              </div>

            </div>
          </div>

          {/* Username */}
          <div className="mb-3">
            <label className="form-label">Username</label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              minLength="3"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email Address</label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              required
            />
          </div>

          {/* Phone */}
          <div className="mb-3">
            <label className="form-label">Phone Number</label>

            <input
              type="tel"
              className="form-control"
              placeholder="Enter 10-digit phone number"
              pattern="[0-9]{10}"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Min 6 chars, 1 uppercase, 1 number, 1 special"
              value={password}
              onChange={(e) => validatePassword(e.target.value)}
              required
            />

            {passwordError && (
              <small className="text-danger">
                Password must be at least 6 characters long and include
                1 uppercase letter, 1 number, and 1 special character.
              </small>
            )}
          </div>

          {/* Submit */}
          <div className="d-grid">
            <button className="btn btn-auth" type="submit">
              <i className="bi bi-person-check me-1"></i> Register
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default Register;