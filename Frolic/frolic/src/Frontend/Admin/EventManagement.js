import React from "react";
import "../css/institutes.css";
import "../css/admin.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function EventManagement() {
  const navigate = useNavigate();

  const editEvent = (
    name, tagline, desc, dept, location,
    minP, maxP, maxGroups, fees,
    p1, p2, p3,
    coord, student, phone, email
  ) => {

    localStorage.setItem("event_name", name);
    localStorage.setItem("event_tagline", tagline);
    localStorage.setItem("event_desc", desc);
    localStorage.setItem("event_dept", dept);
    localStorage.setItem("event_location", location);
    localStorage.setItem("event_min", minP);
    localStorage.setItem("event_max", maxP);
    localStorage.setItem("event_groups", maxGroups);
    localStorage.setItem("event_fees", fees);
    localStorage.setItem("event_p1", p1);
    localStorage.setItem("event_p2", p2);
    localStorage.setItem("event_p3", p3);
    localStorage.setItem("event_coord", coord);
    localStorage.setItem("event_student", student);
    localStorage.setItem("event_phone", phone);
    localStorage.setItem("event_email", email);

    navigate("/admin/editevent/:id");
  };

  return (
    <section className="hero-section">
      <div className="container">

        <div className="text-center mb-4">
          <h1 className="hero-title">EVENT MANAGEMENT</h1>
          <p className="hero-titles">
            All events available for Frolic 2025
          </p>
        </div>

        <div className="text-center mb-4">
          <Link to="/admin/addevent" className="btn main-btn px-4">
            Add Event
          </Link>
        </div>

        <div className="card shadow-sm table-card">
          <div className="table-responsive">

            <table className="table table-hover mb-0 institutes-table">

              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Event Name</th>
                  <th>Department</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {/* Code Fiesta */}
                <tr>
                  <td>1</td>
                  <td>Code Fiesta</td>
                  <td>Computer Engineering</td>
                  <td>2025-09-10</td>
                  <td>
                    <span className="badge bg-success">Active</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        editEvent(
                          "Code Fiesta",
                          "Coding Competition",
                          "Competitive coding event for students",
                          "Computer Engineering",
                          "Auditorium A",
                          1, 3, 50, 200,
                          5000, 3000, 1500,
                          "Prof. Amit Shah",
                          "Rahul Patel",
                          "9876543210",
                          "rahul@gmail.com"
                        )
                      }
                    >
                      Edit
                    </button>

                    <button className="btn btn-sm btn-outline-danger">
                      Delete
                    </button>
                  </td>
                </tr>

                {/* Robo Race */}
                <tr>
                  <td>2</td>
                  <td>Robo Race</td>
                  <td>Mechanical Engineering</td>
                  <td>2025-09-11</td>
                  <td>
                    <span className="badge bg-success">Active</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        editEvent(
                          "Robo Race",
                          "Race your robot",
                          "Robotics competition",
                          "Mechanical Engineering",
                          "Ground Area",
                          2, 5, 30, 300,
                          7000, 4000, 2000,
                          "Prof. Rajesh Mehta",
                          "Amit Joshi",
                          "9123456789",
                          "amit@gmail.com"
                        )
                      }
                    >
                      Edit
                    </button>

                    <button className="btn btn-sm btn-outline-danger">
                      Delete
                    </button>
                  </td>
                </tr>

                {/* Poster Presentation */}
                <tr>
                  <td>3</td>
                  <td>Poster Presentation</td>
                  <td>Electrical Engineering</td>
                  <td>2025-09-12</td>
                  <td>
                    <span className="badge bg-warning text-dark">
                      Upcoming
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        editEvent(
                          "Poster Presentation",
                          "Innovate & Present",
                          "Technical poster presentation competition",
                          "Electrical Engineering",
                          "Seminar Hall",
                          1, 2, 40, 150,
                          4000, 2500, 1000,
                          "Prof. Neha Patel",
                          "Sneha Shah",
                          "9012345678",
                          "sneha@gmail.com"
                        )
                      }
                    >
                      Edit
                    </button>

                    <button className="btn btn-sm btn-outline-danger">
                      Delete
                    </button>
                  </td>
                </tr>

                {/* Dance Battle */}
                <tr>
                  <td>4</td>
                  <td>Dance Battle</td>
                  <td>Cultural Department</td>
                  <td>2025-09-13</td>
                  <td>
                    <span className="badge bg-success">Active</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        editEvent(
                          "Dance Battle",
                          "Feel the Rhythm",
                          "Solo and group dance competition",
                          "Cultural Department",
                          "Open Stage",
                          1, 10, 25, 300,
                          8000, 5000, 2500,
                          "Prof. Kunal Desai",
                          "Priya Mehta",
                          "9988776655",
                          "priya@gmail.com"
                        )
                      }
                    >
                      Edit
                    </button>

                    <button className="btn btn-sm btn-outline-danger">
                      Delete
                    </button>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>
        </div>

      </div>
    </section>
  );
}

export default EventManagement;