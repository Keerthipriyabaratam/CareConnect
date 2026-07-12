import React, { useState } from "react";
import MainLayout from "../layouts/MainLayout";

function Notifications() {

  const [notifications] = useState([

    {
      id: 1,
      title: "Emergency Alert",
      message: "Medical emergency reported in Flat A-101",
      status: "Unread",
      date: "10-07-2026",
    },

    {
      id: 2,
      title: "Visitor Update",
      message: "Visitor entered Society Gate",
      status: "Read",
      date: "09-07-2026",
    },

    {
      id: 3,
      title: "Maintenance",
      message: "Water supply maintenance tomorrow",
      status: "Unread",
      date: "08-07-2026",
    },

  ]);

  return (

    <MainLayout>

      <div className="container-fluid">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h2 className="text-primary">
              🔔 Notifications
            </h2>

            <p className="text-muted">
              Manage all system notifications.
            </p>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-4">

            <div className="card shadow p-3">

              <h5>Total Notifications</h5>

              <h2>{notifications.length}</h2>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow p-3">

              <h5>Unread</h5>

              <h2 className="text-danger">

                {
                  notifications.filter(
                    n => n.status === "Unread"
                  ).length
                }

              </h2>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow p-3">

              <h5>Read</h5>

              <h2 className="text-success">

                {
                  notifications.filter(
                    n => n.status === "Read"
                  ).length
                }

              </h2>

            </div>

          </div>

        </div>

        <div className="card shadow">

          <div className="card-header bg-primary text-white">

            <h5 className="mb-0">

              Notification History

            </h5>

          </div>

          <div className="card-body">

            <table className="table table-bordered table-hover">

              <thead className="table-dark">

                <tr>

                  <th>ID</th>

                  <th>Title</th>

                  <th>Message</th>

                  <th>Date</th>

                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {notifications.map((notification) => (

                  <tr key={notification.id}>

                    <td>{notification.id}</td>

                    <td>{notification.title}</td>

                    <td>{notification.message}</td>

                    <td>{notification.date}</td>

                    <td>

                      {notification.status === "Unread" ? (

                        <span className="badge bg-danger">

                          Unread

                        </span>

                      ) : (

                        <span className="badge bg-success">

                          Read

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

export default Notifications;