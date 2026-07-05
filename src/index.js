const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Automation App Started Successfully 🚀");
});

app.post("/api", (req, res) => {
  res.json({
    success: true,
    message: "API Working Successfully",
    data: req.body
  });
});

app.listen(3000, () => {
  console.log("Server Running on Port 3000");
});
