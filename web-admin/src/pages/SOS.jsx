import React, { useState } from "react";
import MainLayout from "../layouts/MainLayout";

function SOS() {

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      resident: "Ramesh Kumar",
      location: "Flat A-101",
      emergency: "Medical Emergency",
      status: "Active",
    },
    {
      id: 2,
      resident: "Sita Devi",
      location: "Flat B-203",
      emergency: "Fire Alert",
      status: "Resolved",
    },
  ]);

  return (
    <MainLayout>

      <div className="container-fluid">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h2 className="text-danger">
              🚨 SOS Alert Management
            </h2>

            <p className="text-muted">
              Monitor emergency alerts raised by residents.
            </p>

          </div>

          <button className="btn btn-danger">
            Active Alerts ({alerts.filter(a => a.status === "Active").length})
          </button>

        </div>

        <div className="row mb-4">

          <div className="col-md-4">

            <div className="card shadow p-3">

              <h5>Total Alerts</h5>

              <h2>{alerts.length}</h2>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow p-3">

              <h5>Active Alerts</h5>

              <h2 className="text-danger">
                {alerts.filter(a => a.status === "Active").length}
              </h2>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow p-3">

              <h5>Resolved Alerts</h5>

              <h2 className="text-success">
                {alerts.filter(a => a.status === "Resolved").length}
              </h2>

            </div>

          </div>

        </div>

        <div className="card shadow">

          <div className="card-header bg-danger text-white">

            <h5 className="mb-0">
              SOS Alert History
            </h5>

          </div>

          <div className="card-body">

            <table className="table table-bordered table-hover">

              <thead className="table-dark">

                <tr>

                  <th>ID</th>
                  <th>Resident</th>
                  <th>Location</th>
                  <th>Emergency</th>
                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {alerts.map((alert) => (

                  <tr key={alert.id}>

                    <td>{alert.id}</td>

                    <td>{alert.resident}</td>

                    <td>{alert.location}</td>

                    <td>{alert.emergency}</td>

                    <td>

                      {alert.status === "Active" ? (

                        <span className="badge bg-danger">
                          Active
                        </span>

                      ) : (

                        <span className="badge bg-success">
                          Resolved
                        </span>

                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </MainLayout>
  );
}

export default SOS;