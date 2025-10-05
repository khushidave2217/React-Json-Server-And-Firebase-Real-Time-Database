import React, { useEffect, useState } from "react";
import axios from "axios";

const Task3 = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null);

  // Fetch API Data
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("http://localhost:3000/users");
      setData(res.data);
    } catch (err) {
      setError(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Data</h2>

      
      {loading && <div className="spinner">Loading...</div>}

      
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {/* Data Display */}
      {!loading && !error && (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {data.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Reload Button */}
      <button onClick={fetchData} disabled={loading}>
        Refresh
      </button>
    </div>
  );
};

export default Task3;
