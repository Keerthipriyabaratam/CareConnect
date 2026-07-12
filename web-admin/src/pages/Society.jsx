import React, { useState, useEffect } from "react";

function Society() {

    const [societies, setSocieties] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const token = localStorage.getItem("access");

    useEffect(() => {
        fetchSocieties();
    }, []);

    const fetchSocieties = async () => {

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/api/societies/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (Array.isArray(data)) {
                setSocieties(data);
            } else {
                setSocieties([]);
                console.log(data);
            }

        } catch (error) {
            console.log(error);
            setSocieties([]);
        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const createSociety = async () => {

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/api/societies/",
                {
                    method: "POST",

                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify(formData),
                }
            );

            if (response.ok) {

                alert("Society Created Successfully");

                setFormData({
                    name: "",
                    address: "",
                    city: "",
                    state: "",
                    pincode: "",
                });

                fetchSocieties();

            } else {

                alert("Error Creating Society");

            }

        } catch (error) {

            console.log(error);

        }

    };

    const deleteSociety = async (id) => {

        try {

            await fetch(
                `http://127.0.0.1:8000/api/societies/${id}/`,
                {
                    method: "DELETE",

                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            fetchSocieties();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-5">

            <h2 className="mb-4">Society Management</h2>

            <div className="card shadow p-4 mb-4">

                <input
                    className="form-control mb-3"
                    placeholder="Society Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    placeholder="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    placeholder="City"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    placeholder="State"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    placeholder="Pincode"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                />

                <button
                    className="btn btn-primary"
                    onClick={createSociety}
                >
                    Create Society
                </button>

            </div>

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    <h5 className="mb-0">
                        Society List
                    </h5>

                </div>

                <div className="card-body">

                    <table className="table table-bordered table-hover">

                        <thead className="table-dark">

                            <tr>

                                <th>ID</th>
                                <th>Name</th>
                                <th>City</th>
                                <th>State</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {societies.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="text-center"
                                    >

                                        No Societies Found

                                    </td>

                                </tr>

                            ) : (

                                societies.map((society) => (

                                    <tr key={society.id}>

                                        <td>{society.id}</td>

                                        <td>{society.name}</td>

                                        <td>{society.city}</td>

                                        <td>{society.state}</td>

                                        <td>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    deleteSociety(society.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Society;