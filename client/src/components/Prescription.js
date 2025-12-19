import React, { useState, useEffect } from "react";
import "../styles/PrescriptionUpload.css";
import ImageModal from "../components/ImageModal"; // ✅ Import modal

const Prescription = () => {
  const [activeTab, setActiveTab] = useState("upload");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null); // ✅ For modal

  // ✅ Fetch prescriptions
  const fetchPrescriptions = async () => {
    try {
      setLoading(true);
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

  useEffect(() => {
    if (activeTab === "my") {
      fetchPrescriptions();
    }
  }, [activeTab]);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must log in first");
      return;
    }

    const formData = new FormData();
    formData.append("prescription", file);

    try {
      const res = await fetch("http://localhost:5000/api/prescriptions/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert("Prescription uploaded successfully!");
        setFile(null);
        setPreview(null);
        setActiveTab("my"); // ✅ Auto-switch
        fetchPrescriptions();
      } else {
        alert(data.msg || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="upload-container">
      <h2>Prescription Portal</h2>

      {/* 🔹 Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "upload" ? "tab active" : "tab"}
          onClick={() => setActiveTab("upload")}
        >
          Upload Prescription
        </button>
        <button
          className={activeTab === "my" ? "tab active" : "tab"}
          onClick={() => setActiveTab("my")}
        >
          My Prescriptions
        </button>
      </div>

      {/* 🔹 Upload Section */}
      {activeTab === "upload" && (
        <div className="upload-box">
          <div className="file-input-wrapper">
            <label htmlFor="file-upload" className="file-label">
              {file ? file.name : "📂 Choose Prescription File"}
            </label>
            <input
              type="file"
              id="file-upload"
              className="file-input"
              onChange={handleFileChange}
            />
          </div>

          {preview && (
            <div className="preview-box">
              <p>Preview:</p>
              <img
                src={preview}
                alt="Prescription preview"
                onClick={() => setSelectedImage(preview)} // ✅ Click to enlarge
                style={{ cursor: "pointer" }}
              />
            </div>
          )}

          <button className="upload-btn" onClick={handleUpload}>
            Upload Prescription
          </button>
        </div>
      )}

      {/* 🔹 My Prescriptions */}
      {activeTab === "my" && (
        <div className="my-prescriptions">
          {loading ? (
            <p>Loading prescriptions...</p>
          ) : prescriptions.length === 0 ? (
            <p>No prescriptions uploaded yet.</p>
          ) : (
            prescriptions.map((p) => (
              <div key={p._id} className="prescription-card">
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
                  style={{ margin: "10px 0", cursor: "pointer" }}
                  onClick={() =>
                    setSelectedImage(`http://localhost:5000/${p.filePath}`)
                  } // ✅ Click to enlarge
                />

                {p.medicines && p.medicines.length > 0 ? (
                  <div className="medicine-list">
                    <h4>Medicines Suggested</h4>
                    {p.medicines.map((m, i) => (
                      <div key={i} className="medicine-item">
                        <span className="med-name">{m.name}</span>
                        <span className="med-qty">{m.quantity} pcs</span>
                        <span className="med-price">₹{m.price}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: "gray" }}>
                    ⏳ Waiting for pharmacist review
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* 🔹 Image Modal (Full Screen) */}
      {selectedImage && (
        <ImageModal imageUrl={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </div>
  );
};

export default Prescription;
