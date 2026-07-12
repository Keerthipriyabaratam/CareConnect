import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        role: "RESIDENT",
        flat_number: "",
        resident_username: "",
        skills: "",
        shift: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        console.log("Register button clicked");
        console.log(formData);

        try {

            const response = await fetch("http://127.0.0.1:8000/api/register/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            console.log("Response Status:", response.status);

            const data = await response.json();

            console.log("Response Data:", data);

            if (response.ok) {

                alert("Registration Successful!");
                navigate("/login");

            } else {

                alert(JSON.stringify(data));

            }

        } catch (error) {

            console.error("Fetch Error:", error);
            alert("Fetch Error: " + error.message);

        }
    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>

                <h2 className="text-center text-primary mb-4">
                    CareConnect Registration
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-3"
                        placeholder="Username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <select
                        className="form-select mb-3"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                    >
                        <option value="RESIDENT">Resident</option>
                        <option value="GUARDIAN">Guardian</option>
                        <option value="VOLUNTEER">Volunteer</option>
                        <option value="SECURITY">Security</option>
                        <option value="ADMIN">Admin</option>
                    </select>

                    {formData.role === "RESIDENT" && (
                        <input
                            className="form-control mb-3"
                            placeholder="Flat Number"
                            name="flat_number"
                            value={formData.flat_number}
                            onChange={handleChange}
                            required
                        />
                    )}

                    {formData.role === "GUARDIAN" && (
                        <input
                            className="form-control mb-3"
                            placeholder="Resident Username"
                            name="resident_username"
                            value={formData.resident_username}
                            onChange={handleChange}
                            required
                        />
                    )}

                    {formData.role === "VOLUNTEER" && (
                        <input
                            className="form-control mb-3"
                            placeholder="Skills"
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            required
                        />
                    )}

                    {formData.role === "SECURITY" && (
                        <input
                            className="form-control mb-3"
                            placeholder="Shift"
                            name="shift"
                            value={formData.shift}
                            onChange={handleChange}
                            required
                        />
                    )}

                    <button className="btn btn-success w-100">
                        Register
                    </button>

                </form>

                <div className="text-center mt-3">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </div>

            </div>

        </div>

    );
}

export default Register;