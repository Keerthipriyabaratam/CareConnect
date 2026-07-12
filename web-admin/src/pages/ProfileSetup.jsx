
import React, { useEffect, useState } from "react";
import axios from "axios";

function ProfileSetup() {

  const token = localStorage.getItem("access");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const [societies, setSocieties] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [flats, setFlats] = useState([]);

  const [selectedSociety, setSelectedSociety] = useState("");
  const [selectedBlock, setSelectedBlock] = useState("");
  const [selectedFlat, setSelectedFlat] = useState("");

  useEffect(() => {
    loadSocieties();
    loadBlocks();
    loadFlats();
  }, []);

  const loadSocieties = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/api/societies/",
        config
      );

      setSocieties(Array.isArray(res.data) ? res.data : []);

    } catch (error) {

      console.log(error);

      setSocieties([]);

    }

  };

  const loadBlocks = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/api/blocks/",
        config
      );

      setBlocks(Array.isArray(res.data) ? res.data : []);

    } catch (error) {

      console.log(error);

      setBlocks([]);

    }

  };

  const loadFlats = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/api/flats/",
        config
      );

      setFlats(Array.isArray(res.data) ? res.data : []);

    } catch (error) {

      console.log(error);

      setFlats([]);

    }

  };

  const handleSubmit = () => {

    if (
      selectedSociety === "" ||
      selectedBlock === "" ||
      selectedFlat === ""
    ) {

      alert("Please select Society, Block and Flat");

      return;

    }

    alert("Profile Setup Saved Successfully!");

  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="mb-4 text-primary">

          Resident Profile Setup

        </h2>

        <label>Society</label>

        <select
          className="form-control mb-3"
          value={selectedSociety}
          onChange={(e) => setSelectedSociety(e.target.value)}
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

        <label>Block</label>

        <select
          className="form-control mb-3"
          value={selectedBlock}
          onChange={(e) => setSelectedBlock(e.target.value)}
        >

          <option value="">Select Block</option>

          {blocks
            .filter(
              (block) =>
                block.society === Number(selectedSociety)
            )
            .map((block) => (

              <option
                key={block.id}
                value={block.id}
              >

                {block.name}

              </option>

            ))}

        </select>

        <label>Flat</label>

        <select
          className="form-control mb-4"
          value={selectedFlat}
          onChange={(e) => setSelectedFlat(e.target.value)}
        >

          <option value="">Select Flat</option>

          {flats
            .filter(
              (flat) =>
                flat.block === Number(selectedBlock)
            )
            .map((flat) => (

              <option
                key={flat.id}
                value={flat.id}
              >

                {flat.flat_number}

              </option>

            ))}

        </select>

        <button
          className="btn btn-success"
          onClick={handleSubmit}
        >

          Save Profile

        </button>

      </div>

    </div>

  );

}

export default ProfileSetup;