import Customer from "../models/customer.model.js";

// 1. Create New Customer
export const createCustomer = async (req, res) => {
  try {
    const { name, phone, assignedRoom, status, email, nationalId, address } = req.body;

    // Xaqiiji in magacu ku jiro request-ka
    if (!name) {
      return res.status(400).json({ message: "Magaca macmiilka waa lagama maarmaan." });
    }

    const newCustomer = new Customer({
      name,
      phone,
      assignedRoom,
      status: status || "Active",
      email,
      nationalId,
      address,
    });

    await newCustomer.save();
    res.status(201).json(newCustomer);
  } catch (error) {
    console.error("Error creating customer:", error);
    res.status(500).json({ message: error.message });
  }
};

// 2. Get All Customers
export const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.status(200).json(customers);
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).json({ message: error.message });
  }
};
export const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.status(200).json(customers);
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).json({ message: error.message });
  }
};

// 3. Update Customer
export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedCustomer = await Customer.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedCustomer) {
      return res.status(404).json({ message: "Macmiilkan ma jiro." });
    }

    res.status(200).json(updatedCustomer);
  } catch (error) {
    console.error("Error updating customer:", error);
    res.status(500).json({ message: error.message });
  }
};

// 4. Delete Customer
export const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCustomer = await Customer.findByIdAndDelete(id);

    if (!deletedCustomer) {
      return res.status(404).json({ message: "Macmiilkan ma jiro." });
    }

    res.status(200).json({ message: "Macmiilka waa la tiray." });
  } catch (error) {
    console.error("Error deleting customer:", error);
    res.status(500).json({ message: error.message });
  }
};