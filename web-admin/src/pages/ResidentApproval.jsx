import React, { useEffect, useState } from "react";

function ResidentApproval() {

    const [residents, setResidents] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchResidents();
    }, []);

    const fetchResidents = async () => {

        try {

            const token = localStorage.getItem("access");

            const response = await fetch(
                "http://127.0.0.1:8000/api/residents/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (Array.isArray(data)) {

                setResidents(data);

            }

            else if (Array.isArray(data.results)) {

                setResidents(data.results);

            }

            else {

                console.log("Residents API:", data);

                setResidents([]);

            }

        }

        catch (error) {

            console.log(error);

            setResidents([]);

        }

    };

    const approveResident = async (id) => {

        const token = localStorage.getItem("access");

        await fetch(

            `http://127.0.0.1:8000/api/resident/${id}/approve/`,

            {

                method: "PATCH",

                headers: {

                    Authorization: `Bearer ${token}`,

                    "Content-Type": "application/json",

                },

                body: JSON.stringify({

                    approval_status: "APPROVED",

                }),

            }

        );

        fetchResidents();

    };

    const filteredResidents =

        (Array.isArray(residents) ? residents : []).filter(

            (resident) =>

                resident.username
                    ?.toLowerCase()
                    .includes(search.toLowerCase())

        );

    return (

        <div className="container mt-5">

            <h2 className="mb-4">

                Resident Approval Dashboard

            </h2>

            <input

                className="form-control mb-3"

                placeholder="Search Resident..."

                value={search}

                onChange={(e) =>

                    setSearch(e.target.value)

                }

            />

            <table className="table table-bordered table-striped">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Username</th>

                        <th>Email</th>

                        <th>Status</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>
                                        {filteredResidents.length === 0 ? (

                        <tr>

                            <td
                                colSpan="5"
                                className="text-center"
                            >

                                No Residents Found

                            </td>

                        </tr>

                    ) : (

                        filteredResidents.map((resident) => (

                            <tr key={resident.id}>

                                <td>{resident.id}</td>

                                <td>{resident.username}</td>

                                <td>{resident.email}</td>

                                <td>

                                    <span
                                        className={
                                            resident.approval_status === "APPROVED"
                                                ? "badge bg-success"
                                                : resident.approval_status === "REJECTED"
                                                ? "badge bg-danger"
                                                : "badge bg-warning text-dark"
                                        }
                                    >

                                        {resident.approval_status}

                                    </span>

                                </td>

                                <td>

                                    <button
                                        className="btn btn-success btn-sm"
                                        onClick={() =>
                                            approveResident(
                                                resident.id
                                            )
                                        }
                                    >

                                        Approve

                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}

export default ResidentApproval;