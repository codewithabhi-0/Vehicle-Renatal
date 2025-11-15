const express = require("express");
const { dbconnection } = require("./connection");
const { Router } = require("./routes");
const cors = require("cors");

const port = 5000;

const app = express();
app.use(express.json());

app.use(cors());

dbconnection();

app.use("/cartrade", Router);

app.listen(port, () => {
  console.log(`Server is working on http://localhost:${port}`);
});
