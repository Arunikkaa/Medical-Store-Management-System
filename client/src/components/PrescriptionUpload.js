import React, { useState } from "react";
import '../styles/PrescriptionUpload.css';
const UploadPrescription = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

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
        console.log(data);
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
      <h2>Upload Your Prescription</h2>

      {/* 🔹 Styled File Input */}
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
          <img src={preview} alt="Prescription preview" />
        </div>
      )}

      <button className="upload-btn" onClick={handleUpload}>
        Upload Prescription
      </button>
    </div>
  );
};

export default UploadPrescription;
