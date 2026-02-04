const express = require("express");
const router = express.Router();
const Donor = require("../models/Donor");

router.post("/add", async (req, res) => {
  const { name, age, bloodGroup, phone } = req.body;

  if (!name || !age || !bloodGroup || !phone) {
    return res.status(400).json({ message: "All fields required" });
  }

  const donor = new Donor({ name, age, bloodGroup, phone });
  await donor.save();
  res.json(donor);
});

router.get("/", async (req, res) => {
  const donors = await Donor.find();
  res.json(donors);
});

module.exports = router;
