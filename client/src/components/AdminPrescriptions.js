// import React, { useEffect, useState } from "react";
// //import "../styles/admin.css"; // reuse admin styles

// const AdminPrescriptions = () => {
//   const [prescriptions, setPrescriptions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editId, setEditId] = useState(null);
//   const [newMedicines, setNewMedicines] = useState([{ name: "", quantity: "", price: "" }]);

//   // Function to refetch prescriptions
//   const fetchPrescriptions = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await fetch("http://localhost:5000/api/prescriptions/all", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const data = await res.json();
//       setPrescriptions(data);
//     } catch (err) {
//       console.error("Error fetching prescriptions:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPrescriptions();
//   }, []);

//   const handleMedicineChange = (index, field, value) => {
//     const updated = [...newMedicines];
//     updated[index][field] = value;
//     setNewMedicines(updated);
//   };

//   const addMedicineRow = () => {
//     setNewMedicines([...newMedicines, { name: "", quantity: "", price: "" }]);
//   };

//   const saveMedicines = async (id) => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await fetch(`http://localhost:5000/api/prescriptions/${id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ medicines: newMedicines }),
//       });

//       if (res.ok) {
//         alert("Medicines saved successfully!");
//         setEditId(null);
//         setNewMedicines([{ name: "", quantity: "", price: "" }]);
//         fetchPrescriptions(); // Refresh the list
//       } else {
//         alert("Failed to save medicines");
//       }
//     } catch (err) {
//       console.error("Error saving medicines:", err);
//     }
//   };

//   // NEW: Function to handle deletion
//   const handleDelete = async (id) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete this prescription?");
//     if (!confirmDelete) return;

//     try {
//       const token = localStorage.getItem("token");
//       const res = await fetch(`http://localhost:5000/api/prescriptions/${id}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (res.ok) {
//         alert("Prescription deleted successfully!");
//         fetchPrescriptions(); // Refresh the list
//       } else {
//         alert("Failed to delete prescription.");
//       }
//     } catch (err) {
//       console.error("Error deleting prescription:", err);
//     }
//   };

//   if (loading) return <p>Loading prescriptions...</p>;

//   return (
//     <div className="admin-section">
//       <h2 className="section-title">Prescription Review</h2>
//       {prescriptions.length === 0 ? (
//         <p>No prescriptions uploaded yet.</p>
//       ) : (
//         prescriptions.map((p) => (
//           <div key={p._id} className="product-card">
//             <div className="product-info">
//               <p><strong>User:</strong> {p.user?.email || "Unknown"}</p>
//               <p><strong>Status:</strong> {p.status}</p>
//               <img
//                 src={`http://localhost:5000/${p.filePath}`}
//                 alt="Prescription"
//                 className="product-image"
//               />
//               {p.medicines && p.medicines.length > 0 && (
//                 <div>
//                   <h4>Current Medicines:</h4>
//                   <ul>
//                     {p.medicines.map((m, i) => (
//                       <li key={i}>
//                         {m.name} – {m.quantity} pcs – ₹{m.price}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </div>

//             <div className="product-actions">
//               {editId === p._id ? (
//                 <div>
//                   <h4>Add / Update Medicines:</h4>
//                   {newMedicines.map((m, i) => (
//                     <div key={i} className="form-row">
//                       <input
//                         type="text"
//                         placeholder="Name"
//                         value={m.name}
//                         onChange={(e) => handleMedicineChange(i, "name", e.target.value)}
//                       />
//                       <input
//                         type="number"
//                         placeholder="Qty"
//                         value={m.quantity}
//                         onChange={(e) => handleMedicineChange(i, "quantity", e.target.value)}
//                       />
//                       <input
//                         type="number"
//                         placeholder="Price"
//                         value={m.price}
//                         onChange={(e) => handleMedicineChange(i, "price", e.target.value)}
//                       />
//                     </div>
//                   ))}
//                   <button className="action-button" onClick={addMedicineRow}>
//                     + Add Another
//                   </button>
//                   <button
//                     className="action-button add-product-button"
//                     onClick={() => saveMedicines(p._id)}
//                   >
//                     Save
//                   </button>
//                   <button
//                     className="action-button delete-button"
//                     onClick={() => setEditId(null)}
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               ) : (
//                 <>
//                   <button
//                     className="action-button update-button"
//                     onClick={() => setEditId(p._id)}
//                   >
//                     Review & Add Medicines
//                   </button>
//                   {/* NEW: Delete button */}
//                   <button
//                     className="action-button delete-button"
//                     onClick={() => handleDelete(p._id)}
//                   >
//                     Delete Prescription
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default AdminPrescriptions;




import React, { useEffect, useState } from "react";
import "../styles/AdminPrescriptions.css"; // Import the new CSS file

const AdminPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [newMedicines, setNewMedicines] = useState([{ name: "", quantity: "", price: "" }]);

  // Function to refetch prescriptions
  const fetchPrescriptions = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/prescriptions/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPrescriptions(data);
    } catch (err) {
      console.error("Error fetching prescriptions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const handleMedicineChange = (index, field, value) => {
    const updated = [...newMedicines];
    updated[index][field] = value;
    setNewMedicines(updated);
  };

  const addMedicineRow = () => {
    setNewMedicines([...newMedicines, { name: "", quantity: "", price: "" }]);
  };

  const saveMedicines = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/prescriptions/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ medicines: newMedicines }),
      });

      if (res.ok) {
        alert("Medicines saved successfully!");
        setEditId(null);
        setNewMedicines([{ name: "", quantity: "", price: "" }]);
        fetchPrescriptions(); // Refresh the list
      } else {
        alert("Failed to save medicines");
      }
    } catch (err) {
      console.error("Error saving medicines:", err);
    }
  };

  // NEW: Function to handle deletion
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this prescription?");
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/prescriptions/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        alert("Prescription deleted successfully!");
        fetchPrescriptions(); // Refresh the list
      } else {
        alert("Failed to delete prescription.");
      }
    } catch (err) {
      console.error("Error deleting prescription:", err);
    }
  };

  if (loading) return <p>Loading prescriptions...</p>;

  return (
    <div className="prescription-container">
      <h2 className="section-title">Prescription Review</h2>
      {prescriptions.length === 0 ? (
        <p className="no-prescriptions-message">No prescriptions uploaded yet.</p>
      ) : (
        prescriptions.map((p) => (
          <div key={p._id} className="prescription-card">
            <div className="prescription-info">
              <p><strong>User:</strong> {p.user?.email || "Unknown"}</p>
              <p><strong>Status:</strong> {p.status}</p>
              <img
                src={`http://localhost:5000/${p.filePath}`}
                alt="Prescription"
                className="prescription-image" // The error was here. The previous line closed the img tag.
              />
              {p.medicines && p.medicines.length > 0 && (
                <div className="medicines-section">
                  <h4>Current Medicines:</h4>
                  <ul className="medicines-list">
                    {p.medicines.map((m, i) => (
                      <li key={i}>
                        {m.name} – {m.quantity} pcs – ₹{m.price}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="prescription-actions">
              {editId === p._id ? (
                <div>
                  <h4>Add / Update Medicines:</h4>
                  {newMedicines.map((m, i) => (
                    <div key={i} className="form-row">
                      <input
                        type="text"
                        placeholder="Name"
                        value={m.name}
                        onChange={(e) => handleMedicineChange(i, "name", e.target.value)}
                      />
                      <input
                        type="number"
                        placeholder="Qty"
                        value={m.quantity}
                        onChange={(e) => handleMedicineChange(i, "quantity", e.target.value)}
                      />
                      <input
                        type="number"
                        placeholder="Price"
                        value={m.price}
                        onChange={(e) => handleMedicineChange(i, "price", e.target.value)}
                      />
                    </div>
                  ))}
                  <button className="action-button add-another-button" onClick={addMedicineRow}>
                    + Add Another
                  </button>
                  <button
                    className="action-button save-button"
                    onClick={() => saveMedicines(p._id)}
                  >
                    Save
                  </button>
                  <button
                    className="action-button cancel-button"
                    onClick={() => setEditId(null)}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <button
                    className="action-button update-button"
                    onClick={() => setEditId(p._id)}
                  >
                    Review & Add Medicines
                  </button>
                  <button
                    className="action-button delete-button"
                    onClick={() => handleDelete(p._id)}
                  >
                    Delete Prescription
                  </button>
                </>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminPrescriptions;