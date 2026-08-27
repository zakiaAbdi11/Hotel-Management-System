import User from "../models/User.model.js";
import bcrypt from "bcryptjs";

// Diiwaangelinta (Register)
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Fadlan buuxi dhammaan meelaha banaan." });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email-kan horay ayaa loo diiwaangeliyay." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role: role || "User"
        });

        res.status(201).json({ 
            message: "Si guul leh ayaa loo diiwaangeliyay!", 
            user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role } 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Soo gelitaanka (Login)
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Fadlan geli email-ka iyo password-ka." });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User-kan ama Email-kan lama helin." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Password-ka waa khaldan yahay." });
        }

        res.status(200).json({ 
            message: "Waa lagu guuleystay soo gelitaanka!", 
            user: { id: user._id, name: user.name, email: user.email, role: user.role } 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Soo qaadashada dhammaan users-ka (Optional)
export const getAllUser = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};