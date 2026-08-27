import express from "express";
import {
  getAllReports,
  createReport,
  updateReport,
  deleteReport,
} from "../controllers/report.controller.js"; // Hubi in wadadani ay sax tahay

const router = express.Router();

// Dhammaan wadooyinka Reports-ka
router.get("/", getAllReports);          // GET: Soo qaado dhammaan
router.post("/", createReport);        // POST: Abuur mid cusub
router.put("/:id", updateReport);      // PUT: Wax ka beddel mid hore
router.delete("/:id", deleteReport);   // DELETE: Tirtir

export default router;