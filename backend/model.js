const mongoose = require("mongoose");

const CarTradeschema = new mongoose.Schema(
  {
    vechicletype: {
      type: String,
      required: true,
    },
    fullname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phonenumber: {
      type: String,
      required: true,
    },
    licensenumber: {
      type: String,
      required: true,
    },
    pickupdate: {
      type: Date,
      required: true,
    },
    returndate: {
      type: Date,
      required: true,
    },
    pickuplocation: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("car trade", CarTradeschema, "CarTrade");

module.exports = { User };
