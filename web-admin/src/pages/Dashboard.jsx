import React from "react";
import MainLayout from "../layouts/MainLayout";

function Dashboard() {
  return (
    <MainLayout>
      <h1 className="text-primary">CareConnect Dashboard</h1>

      <p className="text-muted">
        Welcome to the CareConnect Admin Portal
      </p>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>Total Residents</h5>
            <h2>120</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>Emergency Contacts</h5>
            <h2>35</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>SOS Alerts</h5>
            <h2>5</h2>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;