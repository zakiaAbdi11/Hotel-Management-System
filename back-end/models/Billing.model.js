import mongoose from "mongoose";

const billingSchema = new mongoose.Schema({
  customerName: { type: String, required: false },
  amount: { type: Number, required: true },
  roomNumber: { type: String, required: false },
  status: { type: String, default: "Paid" },
 paymentMethod: { type: String, required: false },
  createdAt: { type: Date, default: Date.now }
});

const Bill = mongoose.models.Bill || mongoose.model("Bill", billingSchema);
export default Bill;