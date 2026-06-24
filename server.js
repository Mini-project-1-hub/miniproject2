const express = require("express");

const app = express();

app.use(express.json());

let employees = [
  { id: 1, name: "Sridevi", position: "Developer" }
];

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.listen(5000, () => {
  console.log("Server Running");
});