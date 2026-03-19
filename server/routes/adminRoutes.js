import express from "express";
import { compareFaces, markAsFound } from "../controllers/adminController.js";

const router = express.Router();

router.post("/compare", compareFaces);
router.put("/mark-found/:id", markAsFound);

export default router;