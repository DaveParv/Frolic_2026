// Departments.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/institutes.css"; // your custom CSS
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Departments = () => {
  const navigate = useNavigate();

  const editDepartment = (name, institute, description, coordinator) => {
    localStorage.setItem("dept_name", name);
    localStorage.setItem("dept_institute", institute);
    localStorage.setItem("dept_desc", description);
    localStorage.setItem("dept_coord", coordinator);

    navigate("/admin/editdepartment/:id");
  };

  const departmentsData = [
    {
      id: 1,
      name: "Computer Engineering",
      coordinator: "Prof. Amit Shah",
      created: "2025-08-10",
      status: "Active",
      description: "Computer Engineering focuses on software, programming, AI, and system design.",
    },
    {
      id: 2,
      name: "Mechanical Engineering",
      coordinator: "Prof. Rajesh Mehta",
      created: "2025-08-12",
      status: "Active",
      description: "Mechanical Engineering deals with machines, thermodynamics, and manufacturing.",
    },
    {
      id: 3,
      name: "Electrical Engineering",
      coordinator: "Prof. Neha Patel",
      created: "2025-08-14",
      status: "Pending",
      description: "Electrical Engineering focuses on power systems, circuits, and machines.",
    },
    {
      id: 4,
      name: "Civil Engineering",
      coordinator: "Prof. Kunal Desai",
      created: "2025-08-18",
      status: "Active",
      description: "Civil Engineering deals with construction, infrastructure, and structures.",
    },
    {
      id: 5,
      name: "Information Technology",
      coordinator: "Prof. Pooja Joshi",
      created: "2025-08-20",
      status: "Active",
      description: "IT focuses on networking, cybersecurity, cloud computing, and databases.",
    },
  ];

  return (
    <>
    <section className="hero-section">
      <div className="container">
        <div className="text-center mb-4">
          <h1 className="hero-title">DEPARTMENT MANAGEMENT</h1>
          <p className="hero-titles">Manage all departments participating in Frolic 2025</p>
        </div>

        <div className="text-center mb-4">
          <Link to="/admin/adddepartment" className="btn main-btn me-3 mb-2 px-4">
            Add Departments
          </Link>
        </div>

        <div className="row justify-content-center">
          <div className="col-12">
            <div className="card shadow-sm table-card">
              <div className="card-header bg-white border-0 pb-0">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0 fw-semibold text-primary">All Departments</h5>
                </div>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0 institutes-table">
                    <thead className="table-light sticky-top">
                      <tr>
                        <th scope="col" className="fw-semibold">Department ID</th>
                        <th scope="col" className="fw-semibold">Department Name</th>
                        <th scope="col" className="fw-semibold">Head of Department</th>
                        <th scope="col" className="fw-semibold">Created</th>
                        <th scope="col" className="fw-semibold">Status</th>
                        <th scope="col" className="fw-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {departmentsData.map((dept) => (
                        <tr key={dept.id}>
                          <td className="fw-medium">{dept.id}</td>
                          <td className="fw-semibold">{dept.name}</td>
                          <td>{dept.coordinator}</td>
                          <td>{dept.created}</td>
                          <td>
                            <span
                              className={`badge ${
                                dept.status === "Active" ? "bg-success" : "bg-warning text-dark"
                              }`}
                            >
                              {dept.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-warning me-2"
                              onClick={() =>
                                editDepartment(dept.name, "Darshan University", dept.description, dept.coordinator)
                              }
                            >
                              Edit
                            </button>
                            <button className="btn btn-sm btn-outline-danger">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
</>
  );
};

export default Departments;