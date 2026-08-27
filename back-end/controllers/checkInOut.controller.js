import CheckInOut from "../models/checkInOut.model.js";

// 1. Hel dhammaan xogta Check-in-ka (Get All)
export const getAllCheckIns = async (req, res) => {
    try {
        const checkIns = await CheckInOut.find();
        res.status(200).json(checkIns);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. Samee Check-in cusub oo keydi (Create)
export const createCheckIn = async (req, res) => {
    try {
        const newCheckIn = new CheckInOut(req.body);
        const savedCheckIn = await newCheckIn.save();
        res.status(201).json(savedCheckIn);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Cusboonaysii Check-in adoo isticmaalaya ID-ga (Update)
export const updateCheckIn = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedCheckIn = await CheckInOut.findByIdAndUpdate(id, req.body, { 
            new: true, 
            runValidators: true 
        });

        if (!updatedCheckIn) {
            return res.status(404).json({ message: "Check-in not found" });
        }

        res.status(200).json(updatedCheckIn);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 4. Masax Check-in adoo isticmaalaya ID-ga (Delete)
export const deleteCheckIn = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCheckIn = await CheckInOut.findByIdAndDelete(id);
        
        if (!deletedCheckIn) {
            return res.status(404).json({ message: "Check-in not found" });
        }
        
        res.status(200).json({ message: "Check-in deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};