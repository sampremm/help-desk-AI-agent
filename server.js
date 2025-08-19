import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/Db.js"; // make sure file is named db.js not Db.js

dotenv.config({ override: true });

connectDB();

// Init express
const app = express();
app.use(cors());
app.use(express.json()); 

// Test route
app.get("/", (req, res) => {
  res.json({ message: "API running" });
});

// Start server
const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
