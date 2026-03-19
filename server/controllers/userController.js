import MissingPerson from "../models/MissingPerson.js";
import Report from "../models/Report.js";

import cloudinary from "../services/cloudinary.js";

export const createMissingPerson = async (req, res) => {
  try {
    const { name, phone, location, reward } = req.body;

    // upload image to cloudinary
    const result = await cloudinary.uploader.upload(req.file.path);

    const newPerson = new MissingPerson({
      name,
      imageUrl: result.secure_url,
      phone,
      location,
      reward,
    });

    await newPerson.save();

    res.status(201).json({
      message: "Missing person added successfully",
      data: newPerson,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding missing person",
      error: error.message,
    });
  }
};

export const getAllMissingPersons = async (req, res) => {
  try {
    const persons = await MissingPerson.find().sort({ createdAt: -1 });

    res.status(200).json(persons);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching data",
      error: error.message,
    });
  }
};

export const createReport = async (req, res) => {
  try {
    const { location, missingPersonId } = req.body;

    // upload image to cloudinary
    const result = await cloudinary.uploader.upload(req.file.path);

    const newReport = new Report({
      imageUrl: result.secure_url,
      location,
      missingPersonId,
    });

    await newReport.save();

    res.status(201).json({
      message: "Report submitted successfully",
      data: newReport,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error submitting report",
      error: error.message,
    });
  }
};

export const getReportsByPerson = async (req, res) => {
  try {
    const { id } = req.params;

    const reports = await Report.find({ missingPersonId: id })
      .sort({ createdAt: -1 });

    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching reports",
      error: error.message,
    });
  }
};