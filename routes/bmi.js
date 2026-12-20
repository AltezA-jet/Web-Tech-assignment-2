const express = require("express");
const router = express.Router();
const { getHome, getBMI } = require("../controllers/bmiController");

router.get("/", getHome);
router.post("/calculate-bmi", getBMI);

module.exports = router;
