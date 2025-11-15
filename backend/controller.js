const { User } = require("./model");

const createCarTrade = async (req, res) => {
  try {
    const {
      vehicleType,
      name,
      email,
      phone,
      licenseNumber,
      pickupDate,
      returnDate,
      pickupLocation,
    } = req.body;

    if (
      !vehicleType ||
      !name ||
      !email ||
      !phone ||
      !licenseNumber ||
      !pickupDate ||
      !returnDate ||
      !pickupLocation
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const pickupdate = new Date(pickupDate);
    const returndate = new Date(returnDate);

    if (pickupdate > returndate) {
      return res
        .status(400)
        .json({ message: "Return date must be after pickup date." });
    }

    if (phone.length !== 10) {
      return res
        .status(400)
        .json({ message: "Phone number must be exactly 10 digits" });
    }

    if (licenseNumber.length !== 16) {
      return res.status(400).json({
        message: "License number must be exactly 16 characters long.",
      });
    }

    const booking = new User({
      vechicletype: vehicleType,
      fullname: name,
      email,
      phonenumber: phone,
      licensenumber: licenseNumber,
      pickupdate,
      returndate,
      pickuplocation: pickupLocation,
    });

    await booking.save();

    res.status(201).json({
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({
      message: "Error creating booking",
    });
  }
};

module.exports = { createCarTrade };
