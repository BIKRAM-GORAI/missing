import { runImageMatch } from "../services/pythonService.js";
import MissingPerson from "../models/MissingPerson.js";

export const compareFaces = async (req, res) => {
  try {
    const { missingImageUrl, reportImageUrl } = req.body;

    const result = await runImageMatch(missingImageUrl, reportImageUrl);

    res.status(200).json({
      message: "Comparison done",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error comparing faces",
      error: error.toString(),
    });
  }
};

export const markAsFound = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedPerson = await MissingPerson.findByIdAndUpdate(
      id,
      { status: "found" },
      { new: true }
    );

    res.status(200).json({
      message: "Person marked as found",
      data: updatedPerson,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating status",
      error: error.message,
    });
  }
};