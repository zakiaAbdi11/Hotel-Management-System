import Bill from "../models/Billing.model.js";

// Soo qaado dhammaan biillasha
export const getBills = async (req, res) => {
  try {
    const bills = await Bill.find().sort({ createdAt: -1 });
    res.status(200).json(bills);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bills", error: err.message });
  }
};

// Samee biil cusub
export const createBill = async (req, res) => {
  try {
    const { customerName, amount, roomNumber, status ,  paymentMethod} = req.body;
    
    const newBill = new Bill({
      customerName,
      amount,
      roomNumber,
       paymentMethod,
      status: status || "Paid"
    });

    const savedBill = await newBill.save();
    res.status(201).json(savedBill);
  } catch (err) {
    res.status(500).json({ message: "Error creating bill", error: err.message });
  }
};

// Tirtir biil
export const deleteBill = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBill = await Bill.findByIdAndDelete(id);
    
    if (!deletedBill) {
      return res.status(404).json({ message: "Bill not found" });
    }
    
    res.status(200).json({ message: "Bill deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting bill", error: err.message });
  }
};