import React, { useEffect, useState } from "react";

const MyPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/prescriptions/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (Array.isArray(data)) {
          setPrescriptions(data);
        } else {
          setPrescriptions([]);
        }
      } catch (err) {
        console.error("Error fetching prescriptions:", err);
        setPrescriptions([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading prescriptions...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Prescriptions</h2>
      {prescriptions.length === 0 ? (
        <p>No prescriptions uploaded yet.</p>
      ) : (
        prescriptions.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #ccc",
              margin: "15px 0",
              padding: "15px",
              borderRadius: "8px",
              background: "#fafafa",
            }}
          >
            <p>
              <strong>Status:</strong> {p.status || "Pending"}
            </p>
            <p>
              <strong>Uploaded:</strong>{" "}
              {new Date(p.uploadedAt).toLocaleString()}
            </p>
            <img
              src={`http://localhost:5000/${p.filePath}`}
              alt="Prescription"
              width="200"
              style={{ margin: "10px 0" }}
            />

            {p.medicines && p.medicines.length > 0 ? (
              <div>
                <h4>Medicines Suggested:</h4>
                <ul>
                  {p.medicines.map((m, i) => (
                    <li key={i}>
                      {m.name} – {m.quantity} pcs – ₹{m.price}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => alert("Proceed to Checkout flow")}
                  style={{
                    background: "#2ecc71",
                    color: "#fff",
                    padding: "10px 15px",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Order These Medicines
                </button>
              </div>
            ) : (
              <p style={{ color: "gray" }}>⏳ Waiting for pharmacist review</p>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default MyPrescriptions;
