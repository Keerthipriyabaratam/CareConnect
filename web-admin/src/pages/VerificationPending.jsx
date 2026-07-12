import React from "react";
import { Link } from "react-router-dom";

function VerificationPending() {

    return (

        <div className="container mt-5">

            <div className="card shadow p-5 text-center">

                <h2 className="text-warning">
                    Verification Pending
                </h2>

                <p className="mt-3">
                    Your account has been registered.
                </p>

                <p>
                    Please verify your email to activate your account.
                </p>

                <Link
                    to="/login"
                    className="btn btn-warning mt-3"
                >
                    Back to Login
                </Link>

            </div>

        </div>

    );

}

export default VerificationPending;