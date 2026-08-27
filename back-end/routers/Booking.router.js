import express from "express";
import {
  createBooking,
  getAllBookings,
  deleteBooking,
} from "../controllers/Booking.controller.js";

const router = express.Router();

// 1. Abuurista Booking cusub
router.post("/", createBooking);

// 2. Soo akhrinta dhammaan Bookings-ka
router.get("/", getAllBookings);

// 3. Tirtiridda Booking iyadoo la raacayo ID-ga
router.delete("/:id", deleteBooking);

export default router;