import React, { useState } from "react";
import "../css/login.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useNavigate } from "react-router-dom";

function Login() {

  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const validatePassword = (value) => {
    const minLength = value.length >= 6;
    const hasUpper = /[A-Z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[@$!%*?&]/.test(value);

    if (minLength && hasUpper && hasNumber && hasSpecial) {
      setShowError(false);
      return true;
    } else {
      setShowError(true);
      return false;
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    validatePassword(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validatePassword(password);
    if (!isValid) return;

    // Demo hashing (frontend example)
    const hashedPassword = btoa(password);
    console.log("Hashed Password:", hashedPassword);

    // Role-based redirect
    if (role === "admin") {
      navigate("/admin/admindashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        {/* Logo */}
        <div className="frolic-logo">
          <i className="bi bi-fire"></i>
        </div>

        <h2 className="auth-title">Login</h2>
        <p className="auth-subtitle">Access your Frolic account</p>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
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
              onChange={handlePasswordChange}
              required
            />

            {showError && (
              <small className="text-danger">
                Password must be at least 6 characters long and include
                1 uppercase letter, 1 number, and 1 special character.
              </small>
            )}
          </div>

          {/* Role */}
          <div className="mb-4">
            <label className="form-label">Login As</label>

            <div className="d-flex gap-4 mt-1">

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="role"
                  value="user"
                  checked={role === "user"}
                  onChange={() => setRole("user")}
                />
                <label className="form-check-label">User</label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="role"
                  value="admin"
                  checked={role === "admin"}
                  onChange={() => setRole("admin")}
                />
                <label className="form-check-label">Admin</label>
              </div>

            </div>
          </div>

          {/* Submit */}
          <div className="d-grid">
            <button type="submit" className="btn btn-auth">
              <i className="bi bi-box-arrow-in-right me-1"></i> Login
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default Login;