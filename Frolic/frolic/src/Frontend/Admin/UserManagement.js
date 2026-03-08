import React from "react";
import "../css/institutes.css";
import { useNavigate } from "react-router-dom";
import{ Link } from "react-router-dom";

function UserManagement() {
  const navigate = useNavigate();

  const editUser = (id, username, email, role) => {
    localStorage.setItem("user_id", id);
    localStorage.setItem("user_username", username);
    localStorage.setItem("user_email", email);
    localStorage.setItem("user_role", role);

    navigate(`/admin/edituser/${id}`);
  };

  return (
    <section className="hero-section">
      <div className="container">

        {/* Page Header */}
        <div className="text-center mb-4">
          <h1 className="hero-title">USER MANAGEMENT</h1>
          <p className="hero-titles">Manage registered users</p>
        </div>

        {/* Table */}
        <div className="card shadow-sm table-card">
          <div className="table-responsive">

            <table className="table table-hover mb-0 institutes-table">

              <thead className="table-light">
                <tr>
                  <th>User ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Registered On</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>1</td>
                  <td>dharmik_p</td>
                  <td>dharmik@gmail.com</td>
                  <td>2025-08-10</td>
                  <td>
                    <span className="badge bg-primary">User</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        editUser(1, "dharmik_p", "dharmik@gmail.com", "User")
                      }
                    >
                      Edit
                    </button>

                    <button className="btn btn-sm btn-outline-danger">
                      Delete
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>2</td>
                  <td>paras_admin</td>
                  <td>paras@gmail.com</td>
                  <td>2025-08-12</td>
                  <td>
                    <span className="badge bg-danger">Admin</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        editUser(2, "paras_admin", "paras@gmail.com", "Admin")
                      }
                    >
                      Edit
                    </button>

                    <button className="btn btn-sm btn-outline-danger">
                      Delete
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>3</td>
                  <td>rahul_patel</td>
                  <td>rahul@gmail.com</td>
                  <td>2025-08-15</td>
                  <td>
                    <span className="badge bg-primary">User</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        editUser(3, "rahul_patel", "rahul@gmail.com", "User")
                      }
                    >
                      Edit
                    </button>

                    <button className="btn btn-sm btn-outline-danger">
                      Delete
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>4</td>
                  <td>priya_sharma</td>
                  <td>priya@gmail.com</td>
                  <td>2025-08-18</td>
                  <td>
                    <span className="badge bg-primary">User</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        editUser(4, "priya_sharma", "priya@gmail.com", "User")
                      }
                    >
                      Edit
                    </button>

                    <button className="btn btn-sm btn-outline-danger">
                      Delete
                    </button>
                  </td>
                </tr>

                <tr>
                  <td>5</td>
                  <td>amit_admin</td>
                  <td>amit@gmail.com</td>
                  <td>2025-08-20</td>
                  <td>
                    <span className="badge bg-danger">Admin</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() =>
                        editUser(5, "amit_admin", "amit@gmail.com", "Admin")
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

export default UserManagement;