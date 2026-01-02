// =======================
// BASIC SETUP
// =======================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// =======================
// MONGODB CONNECTION
// =======================
mongoose
  .connect("mongodb+srv://username:password@cluster0.mongodb.net/travelDB")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("MongoDB Error ❌", err));

// =======================
// SCHEMA & MODEL
// =======================
const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  place: String,
  date: String
});

const Booking = mongoose.model("Booking", bookingSchema);

// =======================
// ROUTES
// =======================

// TEST
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

// BOOKING (SAVE TO MONGODB)
app.post("/book", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();

    res.send("Booking saved to MongoDB 🎉");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error saving booking ❌");
  }
});

// FEEDBACK
app.post("/feedback", (req, res) => {
  console.log("FEEDBACK DATA:", req.body);
  res.send("Thanks for your feedback 😊");
});

// CONTACT
app.post("/contact", (req, res) => {
  console.log("CONTACT DATA:", req.body);
  res.send("Message sent successfully 📩");
});

// =======================
// SERVER START
// =======================
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
