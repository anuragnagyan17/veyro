const axios = require("axios");

module.exports.getAddressCoordinate = async (address) => {
  const apiKey = process.env.GOOGLE_MAPS_API;
  const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;

  try {
    const response = await axios.get(url);
    if (response.data.status === "OK") {
      const location = response.data.results[0].geometry.location;
      return {
        ltd: location.lat,
        lng: location.lng,
      };
    } else {
      console.error("Google Maps API error:", response.data);
      throw new Error(
        response.data.error_message ||
          `Unable to fetch coordinates (status: ${response.data.status})`,
      );
    }
  } catch (error) {
    console.error(error);
    throw error;
  }
};
