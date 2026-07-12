import React from "react";
import { Link, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function Dashboard() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    alert("Logged Out Successfully");

    navigate("/login");

  };

  return (

    <MainLayout>

      <div className="container-fluid">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h1 className="fw-bold text-primary">

              CareConnect Dashboard

            </h1>

            <p className="text-muted">

              Welcome to the CareConnect Admin Portal

            </p>

          </div>

          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

        {/* Statistics Cards */}

        <div className="row g-4">

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h6 className="text-muted">

                  👥 Residents

                </h6>

                <h2 className="fw-bold">

                  120

                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h6 className="text-muted">

                  🏢 Societies

                </h6>

                <h2 className="fw-bold">

                  8

                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h6 className="text-muted">

                  🏠 Flats

                </h6>

                <h2 className="fw-bold">

                  240

                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h6 className="text-muted">

                  🚨 SOS Alerts

                </h6>

                <h2 className="text-danger">

                  5

                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h6 className="text-muted">

                  📞 Emergency Contacts

                </h6>

                <h2 className="text-success">

                  35

                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h6 className="text-muted">

                  🔔 Notifications

                </h6>

                <h2 className="text-primary">

                  18

                </h2>

              </div>

            </div>

          </div>

        </div>

        <div className="mt-5"></div>
                <h3 className="mb-3">
          ⚡ Quick Actions
        </h3>

        <div className="d-flex flex-wrap gap-3 mb-5">

          <Link to="/society" className="btn btn-primary">
            🏢 Society
          </Link>

          <Link to="/block" className="btn btn-success">
            🧱 Blocks
          </Link>

          <Link to="/flat" className="btn btn-warning">
            🏠 Flats
          </Link>

          <Link to="/resident-approval" className="btn btn-dark">
            👤 Resident Approval
          </Link>

          <Link to="/profile-setup" className="btn btn-info">
            ⚙ Profile Setup
          </Link>

          <Link to="/emergency-contacts" className="btn btn-danger">
            📞 Emergency Contacts
          </Link>

          <Link to="/sos" className="btn btn-outline-danger">
            🚨 SOS
          </Link>

          <Link to="/notifications" className="btn btn-outline-primary">
            🔔 Notifications
          </Link>

        </div>

        <div className="row">

          <div className="col-md-8">

            <div className="card shadow">

              <div className="card-header bg-primary text-white">

                <h5 className="mb-0">
                  Recent Activities
                </h5>

              </div>

              <div className="card-body">

                <ul className="list-group list-group-flush">

                  <li className="list-group-item">
                    ✅ New Society created successfully
                  </li>

                  <li className="list-group-item">
                    👤 Resident approved
                  </li>

                  <li className="list-group-item">
                    📞 Emergency Contact added
                  </li>

                  <li className="list-group-item">
                    🚨 SOS Alert resolved
                  </li>

                  <li className="list-group-item">
                    🔔 Notification sent to all residents
                  </li>

                </ul>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow">

              <div className="card-header bg-success text-white">

                <h5 className="mb-0">
                  System Status
                </h5>

              </div>

              <div className="card-body">

                <p>🟢 Backend Server : Online</p>

                <p>🟢 Database : Connected</p>

                <p>🟢 JWT Authentication : Active</p>

                <p>🟢 APIs : Running Successfully</p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </MainLayout>

  );

}

export default Dashboard;