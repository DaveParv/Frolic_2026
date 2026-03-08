import React from "react";
import "../css/admin.css";


function AdminDashboard() {
  return (
    <>

      {/* Page Header */}
      <section className="page-header">
        <div className="container text-center">
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">
            Manage Frolic 2026 events, users, and reports
          </p>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="container my-5">
        <div className="row g-4">

          <StatCard icon="bi-calendar-event" number="25" label="Total Events" />

          <StatCard icon="bi-people" number="1200+" label="Registered Users" />

          <StatCard icon="bi-building" number="60" label="Institutes" />

          <StatCard icon="bi-award" number="18" label="Winners Declared" />

        </div>
      </section>

      {/* Recent Activity */}
      <section className="container mb-5">
        <div className="card shadow-sm">

          <div className="card-body">

            <h5 className="fw-bold mb-3">Recent Activities</h5>

            <div className="table-responsive">

              <table className="table table-hover align-middle text-center">

                <thead className="table-header">
                  <tr>
                    <th>#</th>
                    <th>Activity</th>
                    <th>User</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Winner declared for Code Fiesta</td>
                    <td>Admin</td>
                    <td>12 Feb 2025</td>
                  </tr>

                  <tr>
                    <td>2</td>
                    <td>New event added</td>
                    <td>Admin</td>
                    <td>11 Feb 2025</td>
                  </tr>

                  <tr>
                    <td>3</td>
                    <td>Institute registered</td>
                    <td>Institute Admin</td>
                    <td>10 Feb 2025</td>
                  </tr>
                </tbody>

              </table>

            </div>

          </div>

        </div>
      </section>

    </>
  );
}

function StatCard({ icon, number, label }) {
  return (
    <div className="col-lg-3 col-md-6">
      <div className="stat-card">

        <div className="stat-icon">
          <i className={`bi ${icon}`}></i>
        </div>

        <div className="stat-number">{number}</div>

        <div className="stat-label">{label}</div>

      </div>
    </div>
  );
}

export default AdminDashboard;