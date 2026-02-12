import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Api = () => {
  const [objects, setObjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [name, setName] = useState("");
  const [color, setColor] = useState("");
  const [capacity, setCapacity] = useState("");

  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://api.restful-api.dev/objects");
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      setObjects(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async () => {
    if (!name) return alert("Enter name");

    const newObj = {
      name,
      data: {
        color,
        capacity,
      },
    };

    try {
      const res = await fetch("https://api.restful-api.dev/objects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newObj),
      });

      const created = await res.json();

      // add to list immediately
      setObjects((prev) => [...prev, created]);

      // reset
      setName("");
      setColor("");
      setCapacity("");
    } catch (err) {
      alert("Update failed: " + err.message);
    }
  };

  const deleteProduct = async (event, id) => {
    event.stopPropagation();
    try {
      const result = await fetch(`https://api.restful-api.dev/objects/${id}`, {
        method: "DELETE",
      });
      if (!result.ok) {
        throw new Error("Network response was not ok");
      }
      setObjects((prev) => prev.filter((obj) => obj.id !== id));
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <h3>Add Product</h3>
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
      <button onClick={createProduct}>Add</button>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {objects.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {objects.map((object) => {
            return (
              <>
                <div
                  style={{ padding: 10, border: "1px solid white" }}
                  key={object.id}
                  onClick={() => navigate(`/product/${object.id}`)}
                >
                  {object.name}
                  {object.data != null && (
                    <div>
                      <p>color: {object.data.color}</p>
                      <p>capacity: {object.data.capacity}</p>
                    </div>
                  )}
                  <button onClick={(e) => deleteProduct(e, object.id)}>
                    delete
                  </button>
                </div>
              </>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Api;
