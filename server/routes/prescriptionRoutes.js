import express from "express";
import multer from "multer";
import { authMiddleware } from "../middleware/authMiddleware.js";
import Prescription from "../models/Prescription.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Multer config (save uploads in /uploads)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Upload prescription
router.post("/upload", authMiddleware, upload.single("prescription"), async (req, res) => {
  try {
    const newPrescription = new Prescription({
      user: req.user._id,
      filePath: req.file.path,
    });
    await newPrescription.save();

    res.json({ msg: "Prescription uploaded successfully", prescription: newPrescription });
  } catch (err) {
    res.status(500).json({ msg: "Error saving prescription" });
  }
});

// Get logged-in user's prescriptions
router.get("/my", authMiddleware, async (req, res) => {
  const prescriptions = await Prescription.find({ user: req.user._id });
  res.json(prescriptions);
});

// Admin: view all prescriptions
router.get("/all", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Access denied" });
  }
  const prescriptions = await Prescription.find().populate("user", "email");
  res.json(prescriptions);
});

// Admin: update prescription with medicines
router.put("/:id", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Access denied" });
  }

  const { medicines } = req.body;
  const updated = await Prescription.findByIdAndUpdate(
    req.params.id,
    { medicines, status: "Reviewed" },
    { new: true }
  );

  res.json(updated);
});

// NEW: Admin: delete a prescription
router.delete("/:id", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Access denied" });
  }
  
  try {
    const prescription = await Prescription.findById(req.params.id);
    if (!prescription) {
      return res.status(404).json({ msg: "Prescription not found" });
    }

    // Optional: Delete the image file from the server
    const imagePath = path.join(__dirname, '..', prescription.filePath);
    if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
    }
    
    await Prescription.deleteOne({ _id: req.params.id });

    res.json({ msg: "Prescription deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

export default router;