import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true, // ensures no duplicate order IDs
  },
  userName: {
    type: String,
    required: true,
    trim: true,
  },
  amount: {
    type: Number,
    required: true,
    min: 0, // amount cannot be negative
  },
  status: {
    type: String,
    enum: ["Pending", "Shipped", "Delivered", "Cancelled"], // restricts to specific values
    default: "Pending",
  },
}, { timestamps: true }); // automatically adds createdAt and updatedAt

const Order = mongoose.model("Order", orderSchema);

export default Order;
