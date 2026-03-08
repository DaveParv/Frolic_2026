// WinnersList.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/admin.css"; // Admin CSS
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const WinnerManagement = () => {
  const winners = [
    {
      event: "Code Fiesta",
      position: "1st",
      group: "Code Masters",
      date: "2025-03-15",
      status: "Declared",
    },
    {
      event: "Code Fiesta",
      position: "2nd",
      group: "Logic Lords",
      date: "2025-03-15",
      status: "Declared",
    },
    {
      event: "Robo Race",
      position: "1st",
      group: "Robo Kings",
      date: "2025-03-16",
      status: "Declared",
    },
    {
      event: "Poster Presentation",
      position: "1st",
      group: "Civil Champs",
      date: "2025-03-16",
      status: "Pending",
    },
  ];
  const navigate = useNavigate();

  const editWinner = (winner) => {
    localStorage.setItem("winner_group", winner.group);
    localStorage.setItem("winner_event", winner.event);
    localStorage.setItem("winner_position", winner.position);
    navigate("/admin/editwinner/:id");
  };

  const getStatusBadge = (status) => {
    if (status === "Declared") return <span className="badge bg-success">{status}</span>;
    if (status === "Pending") return <span className="badge bg-warning text-dark">{status}</span>;
    return <span className="badge bg-secondary">{status}</span>;
  };

  return (
    <section className="hero-section">
      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-4">
          <h1 className="hero-title">WINNER MANAGEMENT</h1>
          <p className="hero-titles">Declared winners of Frolic events</p>
        </div>

        {/* Action Button */}
        <div className="text-center mb-4">
          <Link
            to="/admin/addwinner"
            className="btn btn-primary-custom px-4"
          >
            Add Winners
          </Link>
        </div>

        {/* Winners Table */}
        <div className="card shadow-sm table-card">
          <div className="table-responsive">
            <table className="table table-hover mb-0 institutes-table">
              <thead className="table-light">
                <tr>
                  <th>Event</th>
                  <th>Position</th>
                  <th>Group Name</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {winners.map((winner, index) => (
                  <tr key={index}>
                    <td>{winner.event}</td>
                    <td>{winner.position}</td>
                    <td>{winner.group}</td>
                    <td>{winner.date}</td>
                    <td>{getStatusBadge(winner.status)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-warning me-1"
                        onClick={() => editWinner(winner)}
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
    </section>
  );
};

export default WinnerManagement;