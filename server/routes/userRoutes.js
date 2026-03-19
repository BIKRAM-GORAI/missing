import express from "express";
import upload from "../services/multer.js";
import { 
  createMissingPerson, 
  getAllMissingPersons, 
  createReport, 
  getReportsByPerson 
} from "../controllers/userController.js";
const router = express.Router();

router.post("/missing", upload.single("image"), createMissingPerson);
router.get("/missing", getAllMissingPersons);
router.post("/report", upload.single("image"), createReport);
router.get("/report/:id", getReportsByPerson);

export default router;