const axios = require("axios");
const CaptainModel = require("../models/captain.model");
const captainModel = require("../models/captain.model");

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

module.exports.getDistanceTime = async (origin, destination) => {
  if (!origin || !destination) {
    throw new Error("Origin and destination are required");
  }

  const apiKey = process.env.GOOGLE_MAPS_API;
  const url = "https://routes.googleapis.com/directions/v2:computeRoutes";

  try {
    const response = await axios.post(
      url,
      {
        origin: { address: origin },
        destination: { address: destination },
        travelMode: "DRIVE",
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "routes.duration,routes.distanceMeters",
        },
      },
    );

    if (response.data.routes && response.data.routes.length > 0) {
      const route = response.data.routes[0];
      const distanceMeters = route.distanceMeters;
      const durationSeconds = parseInt(route.duration.replace("s", ""), 10);

      return {
        distance: {
          text: `${(distanceMeters / 1000).toFixed(1)} km`,
          value: distanceMeters,
        },
        duration: {
          text: `${Math.round(durationSeconds / 60)} mins`,
          value: durationSeconds,
        },
      };
    } else {
      throw new Error("No route found between origin and destination");
    }
  } catch (error) {
    console.error(
      "Google Routes API error:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

module.exports.getAutoCompleteSuggestions = async (input) => {
  if (!input) {
    throw new Error("query is required");
  }
  const apiKey = process.env.GOOGLE_MAPS_API;
  const url = "https://places.googleapis.com/v1/places:autocomplete";
  try {
    const response = await axios.post(
      url,
      { input },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
        },
      },
    );
    return response.data.suggestions || [];
  } catch (error) {
    console.error(
      "Google Places API error:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

module.exports.getCaptainInTheRadius = async (ltd, lng, radius) => {
  const captains = await captainModel.find({
    location: {
      $geoWithin: {
        $centerSphere: [[ltd, lng], radius / 6371],
      },
    },
  });
  return captains;
};
