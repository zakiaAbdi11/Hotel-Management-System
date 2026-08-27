import Report from "../models/report.model.js";

// Get All Reports
export const getAllReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create Report
export const createReport = async (req, res) => {
  try {
    const { reportTitle, category, date, summary } = req.body;

    const newReport = new Report({
      reportTitle,
      category,
      date,
      summary,
    });

    const savedReport = await newReport.save();
    res.status(201).json(savedReport);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update Report
export const updateReport = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedReport = await Report.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedReport) {
      return res.status(404).json({ message: "Warbixintii lama helin" });
    }

    res.status(200).json(updatedReport);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete Report
export const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedReport = await Report.findByIdAndDelete(id);

    if (!deletedReport) {
      return res.status(404).json({ message: "Warbixintii lama helin" });
    }

    res.status(200).json({ message: "Warbixintii waa la tirtiray" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};