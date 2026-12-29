const mapsService = require("../services/maps.service");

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
