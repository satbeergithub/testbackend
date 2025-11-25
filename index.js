import mongoose from "mongoose";
import express from "express";
import getUserFn from "./controllers/getUser.js";
const app = express();
const port = 5000;

async function main() {
  await mongoose.connect(
    "mongodb+srv://satbeergautam144:uOJpi5pedPaz4Bhu@cluster0.a7b6laa.mongodb.net/testdb",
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
