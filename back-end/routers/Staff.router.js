import express from "express";
import {
  createStaff,
  getAllStaff,
  deleteStaff,
} from "../controllers/Staff.controller.js";

const router = express.Router();

router.post("/", createStaff);
router.get("/", getAllStaff);
router.delete("/:id", deleteStaff);

export default router;