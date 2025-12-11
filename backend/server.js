const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
dotenv.config();
const app = express();
app.use(express.json()); // JSON body parse karega
app.use(cookieParser()); // cookies read karne ke liye
app.use(
  cors({
    origin: "http://localhost:5173", // yahan pe tumhara React frontend hoga
    credentials: true, // cookies allow karne ke liye zaroori
  })
);
// Database connect karo
connectDB();
// Basic route
app.get("/", (req, res) => {
  res.send("API is running...");
});
app.use("/api/auth", authRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));