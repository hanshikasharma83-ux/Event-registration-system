const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// sample events
let events = [
  { id: 1, name: "Tech Workshop", date: "2026-04-10" },
  { id: 2, name: "Hackathon", date: "2026-05-15" }
];

// registrations
let registrations = [];

// Home route
app.get("/", (req, res) => {
  res.send("Event Registration System Running");
});

// View all events
app.get("/events", (req, res) => {
  res.json(events);
});

// Register for event
app.post("/register", (req, res) => {
  const { userName, eventId } = req.body;

  const registration = {
    id: registrations.length + 1,
    userName,
    eventId
  };

  registrations.push(registration);

  res.json({ message: "Registration successful", registration });
});

// View all registrations
app.get("/registrations", (req, res) => {
  res.json(registrations);
});
// Cancel registration
app.delete("/cancel/:id", (req, res) => {
  const id = parseInt(req.params.id);

  registrations = registrations.filter(r => r.id !== id);

  res.json({ message: "Registration cancelled" });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});