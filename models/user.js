import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  city: String,
  isActive: Boolean,
  salary: Number,
  hobbies: [String],
  skills: [String]
});

export const User = mongoose.model("users", userSchema);
