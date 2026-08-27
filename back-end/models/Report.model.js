import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    reportTitle: { type: String, required: true },
    category: { type: String, required: true },
    date: { type: Date, required: true },
    summary: { type: String, required: true },
  },
  { timestamps: true }
);

const Report = mongoose.model("Report", reportSchema);
export default Report;