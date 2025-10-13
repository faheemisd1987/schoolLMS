import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import mongoose from "mongoose";

dotenv.config();
connectDB();

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

const users = [];

app.get("/", (req, res) => {
  res.send("Server is running ...");
});

app.get("/App", (req, res) => {
  res.send("This is my home page ...");
});

app.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  if (users.find((u) => u.email === email)) {
    return res.status(409).json({ message: "User already exists ..." });
  }
  const newUser = { name, email, password };
  users.push(newUser);
  res.status(201).json({ message: "Registration Successful", users, newUser });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }
  res.status(200).json({ message: "Login successful", user });

  const session = { users, expiry: Date.now() + 5 * 60 * 1000 };
  res.json({ message: "login successfully ...", session });
});

app.get("/dashboard", (req, res) => {
  res.json({ message: "Welcome to the Dashboard." });
});

// app.post("/product", (req, res) => {
//   res.status(200).json({ message: "product created" });
// });

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "localhost";

app.listen(PORT, () => {
  console.log(`Server running on port http://${HOST}:${PORT}`);
});
