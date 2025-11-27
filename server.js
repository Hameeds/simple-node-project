const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Simple Node project is running!");
});

app.listen(3000, () => {
  console.log("Server started at http://localhost:3000");
});

