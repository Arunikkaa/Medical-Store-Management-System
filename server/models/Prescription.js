import mongoose from "mongoose";

const prescriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  filePath: { type: String, required: true },
  status: { type: String, default: "Pending" }, // Pending / Reviewed
  medicines: [
    {
      name: String,
      quantity: Number,
      price: Number,
    },
  ],
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Prescription", prescriptionSchema);
