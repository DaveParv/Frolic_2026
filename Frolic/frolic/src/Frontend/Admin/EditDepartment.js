// EditDepartment.js
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap-icons/font/bootstrap-icons.css";
import "../css/admin.css"; // your custom CSS
import { Navigate, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const EditDepartment = () => {
  const [deptName, setDeptName] = useState("");
  const [deptInstitute, setDeptInstitute] = useState("");
  const [deptDesc, setDeptDesc] = useState("");
  const [deptCoord, setDeptCoord] = useState("");
  const [deptImage, setDeptImage] = useState(null);

  const navigate = useNavigate();
  

  // Prefill data from localStorage on component mount
  useEffect(() => {
    setDeptName(localStorage.getItem("dept_name") || "");
    setDeptInstitute(localStorage.getItem("dept_institute") || "");
    setDeptDesc(localStorage.getItem("dept_desc") || "");
    setDeptCoord(localStorage.getItem("dept_coord") || "");
  }, []);

  const handleSubmit = () => {
    // You can handle form submission or API call here
    alert("Department updated successfully!");
    navigate("/admin/departmentmanagement");
  };

  return (
    <section className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow p-4">
            <h1 className="text-center mb-3">Edit Department</h1>
            <p className="text-center mb-4 text-muted">Update department information</p>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    required
                    placeholder="Department Name"
                    value={deptName}
                    onChange={(e) => setDeptName(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    required
                    placeholder="Institute"
                    value={deptInstitute}
                    onChange={(e) => setDeptInstitute(e.target.value)}
                  />
                </div>

                <div className="col-md-12">
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={(e) => setDeptImage(e.target.files[0])}
                  />
                  <small className="text-muted">Leave blank to keep existing image</small>
                </div>

                <div className="col-md-12">
                  <textarea
                    className="form-control"
                    rows="4"
                    required
                    placeholder="Department Description"
                    value={deptDesc}
                    onChange={(e) => setDeptDesc(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    required
                    placeholder="Head of Department"
                    value={deptCoord}
                    onChange={(e) => setDeptCoord(e.target.value)}
                  />
                </div>

              </div>

              <div className="text-center mt-5">
                <button type="submit" className="btn btn-primary-custom btn-lg px-5 me-3" onClick={handleSubmit}>
                  Update Department
                </button>

                <Link to="/admin/departmentmanagement" className="btn btn-outline-primary-custom btn-lg px-5">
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

export default EditDepartment;