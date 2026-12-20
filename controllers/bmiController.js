const fs = require("node:fs/promises");
const path = require("path");
const calculateBMI = require("../models/bmiModel");

const getHome = async (req, res) => {
  try {
    const html = await fs.readFile(
      path.join(__dirname, "..", "views", "index.html"),
      "utf8",
    );
    res.status(200).type("html").send(html);
  } catch (err) {
    res.status(500).json({ error: "Failed to load page" });
  }
};

const getBMI = (req, res) => {
  const { weight, height } = req.body || {};

  const w = Number(weight);
  const h = Number(height);

  if (
    weight === undefined ||
    height === undefined ||
    weight === null ||
    height === null ||
    !Number.isFinite(w) ||
    !Number.isFinite(h) ||
    w <= 0 ||
    h <= 0
  ) {
    return res.status(400).json({
      error: "Weight and height must be finite positive numbers.",
    });
  }

  return res.status(200).json(calculateBMI(w, h));
};

module.exports = { getHome, getBMI };
