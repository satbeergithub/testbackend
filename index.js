import mongoose from "mongoose";
import express from "express";
import getUserFn from "./controllers/getUser.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT
const connectionString = process.env.MONGO_URI
console.log(port)
console.log(connectionString)
async function main() {
  await mongoose.connect(
     connectionString,
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      ssl: true,
    }
  );
}

main()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => console.log(err));

app.get("/getUser",getUserFn) 

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
