import mongoose from "mongoose";
import fs from "fs";
import { User } from "../models/user.js"; // your model file
import  Order  from "../models/order.js";

const usersData = JSON.parse(fs.readFileSync("./users.json", "utf-8"));
const ordersData = JSON.parse(fs.readFileSync("./orders.json", "utf-8"));
const main = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://satbeergautam144:uOJpi5pedPaz4Bhu@cluster0.a7b6laa.mongodb.net/testdb"
    );
    console.log("✅ Connected to MongoDB");  
    // Insert new data
    await User.insertMany(usersData);
    await Order.insertMany(ordersData);
    
    console.log("✅ Data inserted successfully!");
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    // Close connection
    mongoose.connection.close();
  }
};

main();
