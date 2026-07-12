import React, { useState, useEffect } from "react";

function Flat() {

  const token = localStorage.getItem("access");

  const [blocks, setBlocks] = useState([]);
  const [flats, setFlats] = useState([]);

  const [formData, setFormData] = useState({
    block: "",
    flat_number: "",
    floor: "",
  });

  useEffect(() => {
    fetchBlocks();
    fetchFlats();
  }, []);

  const fetchBlocks = async () => {

    try {

      const res = await fetch(
        "http://127.0.0.1:8000/api/blocks/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      setBlocks(Array.isArray(data) ? data : []);

    } catch (error) {

      console.log(error);
      setBlocks([]);

    }

  };

  const fetchFlats = async () => {

    try {

      const res = await fetch(
        "http://127.0.0.1:8000/api/flats/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      setFlats(Array.isArray(data) ? data : []);

    } catch (error) {

      console.log(error);
      setFlats([]);

    }

  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const createFlat = async () => {

    const res = await fetch(
      "http://127.0.0.1:8000/api/flats/",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify(formData),
      }
    );

    if (res.ok) {

      alert("Flat Created Successfully");

      setFormData({
        block: "",
        flat_number: "",
        floor: "",
      });

      fetchFlats();

    } else {

      alert("Failed to Create Flat");

    }

  };

  const deleteFlat = async (id) => {

    await fetch(
      `http://127.0.0.1:8000/api/flats/${id}/`,
      {
        method: "DELETE",

        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchFlats();

  };

  return (

    <div className="container mt-5">

      <h2>Flat Management</h2>

      <div className="card shadow p-4 mb-4">

        <select
          className="form-control mb-3"
          name="block"
          value={formData.block}
          onChange={handleChange}
        >

          <option value="">Select Block</option>

          {blocks.map((block) => (

            <option
              key={block.id}
              value={block.id}
            >

              {block.name}

            </option>

          ))}

        </select>

        <input
          className="form-control mb-3"
          placeholder="Flat Number"
          name="flat_number"
          value={formData.flat_number}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          placeholder="Floor"
          type="number"
          name="floor"
          value={formData.floor}
          onChange={handleChange}
        />

        <button
          className="btn btn-primary"
          onClick={createFlat}
        >
          Create Flat
        </button>

      </div>

      <table className="table table-bordered">

        <thead>

          <tr>

            <th>ID</th>

            <th>Block</th>

            <th>Flat Number</th>

            <th>Floor</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {flats.length === 0 ? (

            <tr>

              <td
                colSpan="5"
                className="text-center"
              >

                No Flats Found

              </td>

            </tr>

          ) : (

            flats.map((flat) => (

              <tr key={flat.id}>

                <td>{flat.id}</td>

                <td>{flat.block}</td>

                <td>{flat.flat_number}</td>

                <td>{flat.floor}</td>

                <td>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteFlat(flat.id)}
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

  );

}

export default Flat;