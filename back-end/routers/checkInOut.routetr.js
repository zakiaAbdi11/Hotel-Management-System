import express from "express";
import { 
    getAllCheckIns, 
    createCheckIn, 
    updateCheckIn, 
    deleteCheckIn 
} from "../controllers/checkInOut.controller.js";

const router = express.Router();

// Get all check-ins
router.get("/", getAllCheckIns);

// Create a new check-in
router.post("/", createCheckIn);

// Update a check-in by ID
router.put("/:id", updateCheckIn);

// Delete a check-in by ID
router.delete("/:id", deleteCheckIn);

export default router;