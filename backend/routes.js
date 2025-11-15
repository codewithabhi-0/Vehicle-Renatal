const express = require("express");

const { createCarTrade } = require("./controller");

const Router = express.Router();

Router.post("/book", createCarTrade);

module.exports = { Router };
