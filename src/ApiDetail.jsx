import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ApiDetail = () => {
  const [objects, setObjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const [update, setUpdate] = useState(false);
  const [updatePatch, setUpdatePatch] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState("");
  const [capacity, setCapacity] = useState("");

  const getProductById = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`https://api.restful-api.dev/objects/${id}`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      setObjects([data]);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateDataSet = async () => {
    setUpdate(!update);
    setName(objects[0].name);
    setColor(objects[0].data.color);
    setCapacity(objects[0].data.capacity);
  };

  const updatePatchDataSet = async () => {
    setUpdatePatch(!updatePatch);
  };

  const updateProduct = async () => {
    if (!id) return;

    const updatedObj = {
      name,
      data: { color, capacity },
    };

    try {
      const res = await fetch(`https://api.restful-api.dev/objects/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedObj),
      });

      const updated = await res.json();

      setObjects((prev) => prev.map((obj) => (obj.id === id ? updated : obj)));
      setUpdate(false);
      setName("");
      setColor("");
      setCapacity("");
    } catch (err) {
      alert("Update failed: " + err.message);
    }
  };

  const updateProductPatch = async () => {
    if (!id) return;

    const updatedFields = {};
    if (name) updatedFields.name = name;
    if (color || color !== "")
      updatedFields.data = { ...updatedFields.data, color };
    if (capacity || capacity !== "")
      updatedFields.data = { ...updatedFields.data, capacity };

    try {
      const res = await fetch(`https://api.restful-api.dev/objects/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFields),
      });
      const updated = await res.json();
      setObjects((prev) => prev.map((obj) => (obj.id === id ? updated : obj)));
      setUpdate(false);
      setName("");
      setColor("");
      setCapacity("");
    } catch (err) {
      alert("Update failed: " + err.message);
    }
  };

  useEffect(() => {
    getProductById(id);
  }, [id]);

  return (
    <div>
      <button onClick={() => navigate("/")}>back</button>
      <button onClick={updateDataSet}>update</button>
      <button
        onClick={() => {
          updatePatchDataSet();
        }}
      >
        update patch
      </button>

      {(update || updatePatch) && (
        <div>
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
          <input
            placeholder="Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
          />
          <button onClick={update ? updateProduct : updatePatch ? updateProductPatch : null}>Update</button>
        </div>
      )}

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {objects.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {objects.map((object) => {
            return (
              <div key={object.id}>
                <h2>{object.name}</h2>
                {object.data != null && (
                  <div>
                    <p>color: {object.data.color}</p>
                    <p>capacity: {object.data.capacity}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ApiDetail;
