import Booking from "../models/Booking.model.js";

// 1. Abuurista Booking Cusub
export const createBooking = async (req, res) => {
  try {
    const { customerName, roomNumber, checkInDate, checkOutDate, totalPrice } = req.body;

    if (!customerName || !roomNumber || !checkInDate || !checkOutDate || !totalPrice) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newBooking = await Booking.create({
      customerName,
      roomNumber,
      checkInDate,
      checkOutDate,
      totalPrice,
    });

    return res.status(201).json(newBooking);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 2. Soo AKhrinta Dhammaan Bookings-ka
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 3. Tirtiridda Booking-ka
export const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBooking = await Booking.findByIdAndDelete(id);

    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    return res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};