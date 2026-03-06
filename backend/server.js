const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

/* Dustbin Data (temporary - later comes from database) */

let bins = [
  { id: 1, name: "Dustbin 1", level: 25, position: [17.385, 78.486], updatedAt: new Date() },
  { id: 2, name: "Dustbin 2", level: 55, position: [17.39, 78.49], updatedAt: new Date() },
  { id: 3, name: "Dustbin 3", level: 90, position: [17.38, 78.48], updatedAt: new Date() }
];

/* Home Route */

app.get("/", (req, res) => {
  res.send("Smart Dustbin Backend Running");
});

/* Get All Dustbins */

app.get("/bins", (req, res) => {
  res.json(bins);
});

/* Update Dustbin Level (Simulated IoT Sensor) */

app.post("/update-bin", (req, res) => {

  const { id, level } = req.body;

  const bin = bins.find((b) => b.id === id);

  if (!bin) {
    return res.status(404).json({ message: "Dustbin not found" });
  }

  bin.level = level;
  bin.updatedAt = new Date();

  res.json({
    message: "Dustbin updated successfully",
    bin: bin
  });

});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});