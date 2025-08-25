const express = require("express");
const app = express();
const PORT = 4101;

const flights = [
  { id: 1, airline: "Air India", route: "DEL → NYC" },
  { id: 2, airline: "Emirates", route: "DXB → LHR" },
];

app.get("/flights", (req, res) => res.json(flights));

app.listen(PORT, () => console.log(`Flight service running on port ${PORT}`));
