import mongoose from "mongoose";

const missingPersonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  reward: {
    type: Number,
    default: 0, // optional field
  },
  status: {
    type: String,
    enum: ["missing", "found"],
    default: "missing",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const MissingPerson = mongoose.model("MissingPerson", missingPersonSchema);

export default MissingPerson;
