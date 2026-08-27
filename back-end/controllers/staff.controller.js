import Staff from "../models/Staff.model.js";

// 1. Abuurista Staff Cusub (POST)
export const createStaff = async (req, res) => {
  try {
    const { name, email, phone, role, salary } = req.body;
    if (!name || !email || !phone || !role || !salary) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newStaff = await Staff.create({ name, email, phone, role, salary });
    return res.status(201).json(newStaff);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 2. Soo Akhrinta Dhammaan Staff-ka (GET)
export const getAllStaff = async (req, res) => {
  try {
    const staffList = await Staff.find().sort({ createdAt: -1 });
    return res.status(200).json(staffList);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 3. Tirtiridda Staff (DELETE)
export const deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Staff.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Staff not found" });
    }
    return res.status(200).json({ message: "Staff deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};