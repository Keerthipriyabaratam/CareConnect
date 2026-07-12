import React, { useState, useEffect } from "react";

function Block() {

  const token = localStorage.getItem("access");

  const [societies, setSocieties] = useState([]);
  const [blocks, setBlocks] = useState([]);

  const [formData, setFormData] = useState({
    society: "",
    name: "",
  });

  useEffect(() => {
    fetchSocieties();
    fetchBlocks();
  }, []);

  const fetchSocieties = async () => {

    try {

      const res = await fetch(
        "http://127.0.0.1:8000/api/societies/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      setSocieties(Array.isArray(data) ? data : []);

    } catch (error) {

      console.log(error);
      setSocieties([]);

    }

  };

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

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const createBlock = async () => {

    const res = await fetch(
      "http://127.0.0.1:8000/api/blocks/",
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

      alert("Block Created Successfully");

      setFormData({
        society: "",
        name: "",
      });

      fetchBlocks();

    } else {

      alert("Failed to Create Block");

    }

  };

  const deleteBlock = async (id) => {

    await fetch(
      `http://127.0.0.1:8000/api/blocks/${id}/`,
      {
        method: "DELETE",

        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchBlocks();

  };

  return (

    <div className="container mt-5">

      <h2>Block Management</h2>

      <div className="card shadow p-4 mb-4">

        <select
          className="form-control mb-3"
          name="society"
          value={formData.society}
          onChange={handleChange}
        >

          <option value="">Select Society</option>

          {societies.map((society) => (

            <option
              key={society.id}
              value={society.id}
            >

              {society.name}

            </option>

          ))}

        </select>

        <input
          className="form-control mb-3"
          placeholder="Block Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <button
          className="btn btn-primary"
          onClick={createBlock}
        >

          Create Block

        </button>

      </div>

      <table className="table table-bordered">

        <thead>

          <tr>

            <th>ID</th>

            <th>Society</th>

            <th>Block</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {blocks.length === 0 ? (

            <tr>

              <td
                colSpan="4"
                className="text-center"
              >

                No Blocks Found

              </td>

            </tr>

          ) : (

            blocks.map((block) => (

              <tr key={block.id}>

                <td>{block.id}</td>

                <td>{block.society}</td>

                <td>{block.name}</td>

                <td>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteBlock(block.id)}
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

export default Block;