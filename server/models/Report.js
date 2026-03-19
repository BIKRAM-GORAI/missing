import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  imageUrl: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  missingPersonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MissingPerson",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Report = mongoose.model("Report", reportSchema);

export default Report;