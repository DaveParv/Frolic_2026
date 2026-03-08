// InstitutesList.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/admin.css"; // admin theme CSS
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";

const InstituteManagement = () => {
  // Sample institute data
  const navigate = useNavigate();
  const institutes = [
    {
      id: 1,
      name: "Darshan University",
      coordinator: "Dharmik Patel",
      created: "2025-08-15",
      status: "Active",
      description:
        "Darshan University is a leading technical institute actively participating in Frolic events.",
    },
    {
      id: 2,
      name: "A.V. Parekh Technical Institute",
      coordinator: "Paras Patel",
      created: "2025-08-20",
      status: "Pending",
      description:
        "A.V. Parekh Technical Institute actively contributes students to technical and cultural events.",
    },
    {
      id: 3,
      name: "Marwadi University",
      coordinator: "Rahul Patel",
      created: "2025-08-22",
      status: "Active",
      description:
        "Marwadi University is known for innovation and strong participation in Frolic.",
    },
    {
      id: 4,
      name: "RK University",
      coordinator: "Priya Sharma",
      created: "2025-08-25",
      status: "Active",
      description:
        "RK University encourages students to participate in national level technical festivals.",
    },
    {
      id: 5,
      name: "Government Polytechnic Rajkot",
      coordinator: "Amit Kumar",
      created: "2025-08-28",
      status: "Active",
      description:
        "Government Polytechnic Rajkot is a reputed institute with consistent Frolic participation.",
    },
  ];

  const editInstitute = (inst) => {
    localStorage.setItem("inst_name", inst.name);
    localStorage.setItem("inst_coordinator", inst.coordinator);
    localStorage.setItem("inst_description", inst.description);
    navigate(`/admin/editinstitute/${inst.id}`);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Active":
        return <span className="badge bg-success">{status}</span>;
      case "Pending":
        return <span className="badge bg-warning text-dark">{status}</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  return (
    <section className="hero-section">
      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-4">
          <h1 className="hero-title mb-3">INSTITUTE MANAGEMENT</h1>
          <p className="hero-subtitle mx-auto">
            Manage institutes, assign coordinators, and track participation for
            Frolic 2025 Event Management System.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="text-center mb-4">
          <Link
            to="/admin/addinstitute"
            className="btn btn-primary-custom me-3 mb-2 px-4"
          >
            Add Institute
          </Link>
        </div>

        {/* Institutes Table */}
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="card shadow-sm table-card">
              <div className="card-header bg-white border-0 pb-0">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0 fw-semibold text-primary">All Institutes</h5>
                </div>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0 institutes-table">
                    <thead className="table-light sticky-top">
                      <tr>
                        <th className="fw-semibold">Institute ID</th>
                        <th className="fw-semibold">Institute Name</th>
                        <th className="fw-semibold">Coordinator</th>
                        <th className="fw-semibold">Created</th>
                        <th className="fw-semibold">Status</th>
                        <th className="fw-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {institutes.map((inst) => (
                        <tr key={inst.id}>
                          <td className="fw-medium">{inst.id}</td>
                          <td className="fw-semibold">{inst.name}</td>
                          <td>{inst.coordinator}</td>
                          <td>{inst.created}</td>
                          <td>{getStatusBadge(inst.status)}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-warning me-1"
                              onClick={() => editInstitute(inst)}
                            >
                              Edit
                            </button>
                            <button className="btn btn-sm btn-outline-danger">
                              Delete
                            </button>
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
  );
};

export default InstituteManagement;