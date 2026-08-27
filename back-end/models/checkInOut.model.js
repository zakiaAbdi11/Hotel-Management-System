import mongoose from "mongoose";

const checkInOutSchema = new mongoose.Schema({
    customer: { type: String, required: true },
    roomNumber: { type: String, required: true },
    checkInDate: { type: String, required: true },
    checkOutDate: { type: String, required: true },
    status: { type: String, required: true, default: "Checked-In" }
}, { timestamps: true });

const CheckInOut = mongoose.model("CheckInOut", checkInOutSchema);
export default CheckInOut;