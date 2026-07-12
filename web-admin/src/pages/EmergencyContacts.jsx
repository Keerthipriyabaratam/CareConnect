import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";

function EmergencyContacts() {

    const [contacts, setContacts] = useState([]);

    const [formData, setFormData] = useState({
        resident: "",
        name: "",
        relationship: "",
        phone_number: "",
        contact_type: "PRIMARY",
        verified: false,
    });

    const token = localStorage.getItem("access");

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/api/emergency-contacts/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

           setContacts(Array.isArray(data) ? data : []);
        } catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const createContact = async () => {

        try {

            await fetch(
                "http://127.0.0.1:8000/api/emergency-contacts/",
                {
                    method: "POST",

                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify(formData),

                }
            );

            alert("Emergency Contact Added Successfully");

            fetchContacts();

        } catch (error) {

            console.log(error);

        }

    };

    const deleteContact = async (id) => {

        if (!window.confirm("Delete this contact?")) return;

        try {

            await fetch(
                `http://127.0.0.1:8000/api/emergency-contacts/${id}/`,
                {
                    method: "DELETE",

                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            fetchContacts();

        } catch (error) {

            console.log(error);

        }

    };

    return (
                <MainLayout>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="text-danger">
                        🚨 Emergency Contact Management
                    </h2>

                    <p className="text-muted">
                        Manage Primary Guardian, Secondary Guardian and Other Contacts
                    </p>
                </div>

            </div>

            <div className="card shadow p-4 mb-4">

                <h5 className="mb-3">
                    Add Emergency Contact
                </h5>

                <input
                    className="form-control mb-3"
                    placeholder="Resident ID"
                    name="resident"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    placeholder="Contact Name"
                    name="name"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    placeholder="Relationship"
                    name="relationship"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    placeholder="Phone Number"
                    name="phone_number"
                    onChange={handleChange}
                />

                <select
                    className="form-control mb-3"
                    name="contact_type"
                    onChange={handleChange}
                >

                    <option value="PRIMARY">
                        Primary Guardian
                    </option>

                    <option value="SECONDARY">
                        Secondary Guardian
                    </option>

                    <option value="OTHER">
                        Other Contact
                    </option>

                </select>

                <button
                    className="btn btn-danger"
                    onClick={createContact}
                >
                    ➕ Add Contact
                </button>

            </div>

            <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">
                        Contact List
                    </h5>

                </div>

                <div className="card-body">

                    <table className="table table-hover table-bordered">

                        <thead className="table-dark">

                            <tr>

                                <th>Name</th>
                                <th>Relationship</th>
                                <th>Phone</th>
                                <th>Guardian Type</th>
                                <th>Status</th>
                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {contacts.length === 0 ? (

                                <tr>

                                    <td colSpan="6" className="text-center">

                                        No Emergency Contacts Found

                                    </td>

                                </tr>

                            ) : (

                                contacts.map((contact) => (

                                    <tr key={contact.id}>

                                        <td>{contact.name}</td>

                                        <td>{contact.relationship}</td>

                                        <td>{contact.phone_number}</td>

                                        <td>

                                            {contact.contact_type === "PRIMARY" && (

                                                <span className="badge bg-primary">

                                                    Primary Guardian

                                                </span>

                                            )}

                                            {contact.contact_type === "SECONDARY" && (

                                                <span className="badge bg-info">

                                                    Secondary Guardian

                                                </span>

                                            )}

                                            {contact.contact_type === "OTHER" && (

                                                <span className="badge bg-secondary">

                                                    Other Contact

                                                </span>

                                            )}

                                        </td>

                                        <td>

                                            {contact.verified ? (

                                                <span className="badge bg-success">

                                                    ✅ Verified

                                                </span>

                                            ) : (

                                                <span className="badge bg-warning text-dark">

                                                    ⏳ Pending

                                                </span>

                                            )}

                                        </td>

                                        <td>

                                            <div className="d-flex gap-2">

                                                <button
                                                    className="btn btn-success btn-sm"
                                                >
                                                    Verify
                                                </button>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        deleteContact(contact.id)
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </MainLayout>

    );

}

export default EmergencyContacts;