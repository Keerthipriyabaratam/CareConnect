import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/token/",
        formData
      );

      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      alert("Login Successful!");

      navigate("/dashboard");

    } catch (error) {
      alert("Invalid Username or Password");
      console.log(error);
    }
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">

      <div className="card shadow p-4" style={{ width: "400px" }}>

        <h2 className="text-center text-primary mb-4">
          CareConnect
        </h2>

        <h5 className="text-center mb-4">
          Login
        </h5>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Username</label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter Username"
              name="username"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              name="password"
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-primary w-100">
            Login
          </button>

        </form>

        <div className="text-center mt-3">
          <p>
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>
        </div>

      </div>

    </div>
  );
}

export default Login;