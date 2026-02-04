const express = require("express");
const router = express.Router();
const Request = require("../models/Request");
const Donor = require("../models/Donor");

router.post("/add", async (req, res) => {
  const { patientName, bloodGroup, hospital, phone } = req.body;

  if (!patientName || !bloodGroup || !hospital || !phone) {
    return res.status(400).json({ message: "All fields required" });
  }

  const matchedDonors = await Donor.find({ bloodGroup });

  const request = new Request({ patientName, bloodGroup, hospital, phone });
  await request.save();

  if (matchedDonors.length > 0) {
    res.json({ matched: true, donors: matchedDonors });
  } else {
    res.json({ matched: false });
  }
});

router.get("/", async (req, res) => {
  const requests = await Request.find();
  res.json(requests);
});

module.exports = router;
