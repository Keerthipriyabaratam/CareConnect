import React from "react";
import { Link } from "react-router-dom";

function RegistrationSuccess() {
    return (
        <div className="container mt-5">
            <div className="card shadow p-5 text-center">

                <h1 className="text-success">
                    Registration Successful 🎉
                </h1>

                <p className="mt-3">
                    Your account has been created successfully.
                </p>

                <Link
                    to="/login"
                    className="btn btn-primary mt-3"
                >
                    Go to Login
                </Link>

            </div>
        </div>
    );
}

export default RegistrationSuccess;