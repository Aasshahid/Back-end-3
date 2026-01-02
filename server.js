const express = require("express");
const cors = require("cors");
const data = require("./data.json");

const app = express();
app.use(cors());

app.get("/products", (req, res) => {
  res.json(data);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
