import React from "react";
import { Link } from "react-router-dom";

function RegistrationError() {

    return (

        <div className="container mt-5">

            <div className="card shadow p-5 text-center">

                <h2 className="text-danger">
                    Registration Failed
                </h2>

                <p className="mt-3">
                    Something went wrong.
                </p>

                <Link
                    to="/register"
                    className="btn btn-danger mt-3"
                >
                    Try Again
                </Link>

            </div>

        </div>

    );

}

export default RegistrationError;