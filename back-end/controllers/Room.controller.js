import Room from "../models/Room.model.js";
export const getAllRoom = async (req, res) => {
try {
    const rooms = await Room.find();
    if (!rooms) {
        return res.status(404).json({ message: "No rooms found" });
    }
    return res.status(200).json(rooms);
} catch (error) {
    return res.status(500).json({ message: error.message });
}
};   

export const getRoomById = async (req, res) => {
try {
    const room = await Room.findById(req.params.id);
    if (!room) {
        return res.status(404).json({ message: "Room not found" });
    }
    return res.status(200).json(room);
} catch (error) {
    return res.status(500).json({ message: error.message });
}
}

export const createRoom =  async (req, res) =>{
try {
     const{ roomNumber, type, price, capacity } = req.body;
    
    if(!roomNumber || !type || !price || !capacity){
        return res.status(400).json({ message: "All fields are required" });
    }
    const newRoom = await Room.create({ roomNumber, type, price, capacity });
    return res.status(201).json(newRoom);
} catch (error) {
    return res.status(500).json({ message: error.message });
}
}

export const updateRoom = async (req, res) =>{
    try {
        const room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }
        return res.status(200).json(room);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const deleteRoom = async (req, res) =>{
    try {
        const room = await Room.findByIdAndDelete(req.params.id);
        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }
        return res.status(200).json({ message: "Room deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
