const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  console.log("Welcome");
  return res.status(200).json({
    success: true,
    message: "Welcome",
  });
});

module.exports = app;
