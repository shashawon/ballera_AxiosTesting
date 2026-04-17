console.log("SERVER FILE LOADED");

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

//TEMP STORAGE
const bookings = {};

app.use(cors());
app.use(express.json());

// LOGGER
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Proxy server is running 🚀");
});

// CREATE BOOKING (ONLY ONE ROUTE)
app.post("/booking", async (req, res) => {
  try {
    console.log("Booking request body:", req.body);

    const response = await axios.post(
      "https://restful-booker.herokuapp.com/booking",
      req.body,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      },
    );

    const { bookingid, booking } = response.data;

    // SAVE LOCALLY
    bookings[bookingid] = booking;

    console.log("Booking API response:", response.data);

    res.json(response.data);
  } catch (error) {
    console.error("Booking Error:", error.message);

    res.status(500).json({
      error: "Booking failed",
      details: error.message,
    });
  }
});

// GET BOOKING BY ID
app.get("/booking/:id", (req, res) => {
  const id = req.params.id;

  console.log("Incoming request: GET /booking/" + id);

  const booking = bookings[id];

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.json({ booking });
});

app.put("/booking/:id", (req, res) => {
  const id = req.params.id;

  console.log("Incoming request: PUT /booking/" + id);

  if (!bookings[id]) {
    return res.status(404).json({ message: "Booking not found" });
  }

  // UPDATE DATA
  bookings[id] = req.body;

  res.json({
    message: "Booking updated successfully",
    booking: bookings[id],
  });
});

app.listen(3001, () => {
  console.log("Proxy server running on http://localhost:3001");
});
