const mongoose = require("mongoose");

async function dbconnection() {
  try {
    await mongoose.connect("mongodb://localhost:27017/MajorProject");
    console.log("Database Connected");
  } catch (error) {
    console.log("Error connecting to Database", error);
  }
}

module.exports = { dbconnection };
