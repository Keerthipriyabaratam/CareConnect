import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        background: "#0d6efd",
        color: "white",
        padding: "20px",
      }}
    >
      <h3>CareConnect</h3>
      <hr />

      <p><Link to="/" style={{color:"white", textDecoration:"none"}}>Dashboard</Link></p>

      <p><Link to="/users" style={{color:"white", textDecoration:"none"}}>Residents</Link></p>

      <p><Link to="/society" style={{color:"white", textDecoration:"none"}}>Society</Link></p>

      <p><Link to="/emergency" style={{color:"white", textDecoration:"none"}}>Emergency</Link></p>

      <p><Link to="/sos" style={{color:"white", textDecoration:"none"}}>SOS Alerts</Link></p>

      <p><Link to="/notifications" style={{color:"white", textDecoration:"none"}}>Notifications</Link></p>
    </div>
  );
}

export default Sidebar;