const mapsService = require("../services/maps.service");
const { validationResult } = require("express-validator");

module.exports.getCoordinates = async (req, res) => {
  const { address } = req.query;

  try {
    const coordinates = await mapsService.getAddressCoordinate(address);
    if (!coordinates) {
      return res.status(404).json({ message: "Coordinates not found" });
    }
    res.status(200).json({ coordinates });
  } catch (error) {
    res.status(500).json({ message: "Failed to get coordinates" });
  }
};

module.exports.getDistanceTime = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { origin, destination } = req.query;
    const distanceTime = await mapsService.getDistanceTime(origin, destination);
    if (!distanceTime) {
      return res.status(404).json({ message: "Distance time not found" });
    }
    res.status(200).json({ distanceTime });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports.getAutoCompleteSuggestions = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { input } = req.query;
    const suggestions = await mapsService.getAutoCompleteSuggestions(input);
    if (!suggestions) {
      return res.status(404).json({ message: "Suggestions not found" });
    }
    res.status(200).json({ suggestions });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
