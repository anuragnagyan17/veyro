const RideSchema = require("../models/ride.model");
const mapsService = require("./maps.service");

async function getFare(pickup, destination) {
  if (!pickup || !destination) {
    throw new Error("Pickup and destination are required");
  }

  const distanceTime = await mapsService.getDistanceTime(pickup, destination);

  const baseFare = {
    auto: 30,
    car: 50,
    motorcycle: 20,
  };

  const perKmRate = {
    auto: 10,
    car: 15,
    motorcycle: 8,
  };

  const perMinuteRate = {
    auto: 2,
    car: 3,
    motorcycle: 1.5,
  };

  const distanceKm = distanceTime.distance.value / 1000;
  const durationMinutes = distanceTime.duration.value / 60;

  const fare = {
    auto: Math.round(
      baseFare.auto +
        distanceKm * perKmRate.auto +
        durationMinutes * perMinuteRate.auto,
    ),
    car: Math.round(
      baseFare.car +
        distanceKm * perKmRate.car +
        durationMinutes * perMinuteRate.car,
    ),
    motorcycle: Math.round(
      baseFare.motorcycle +
        distanceKm * perKmRate.motorcycle +
        durationMinutes * perMinuteRate.motorcycle,
    ),
  };

  return fare;
}

module.exports.createRide = async ({
  user,
  pickup,
  destination,
  vehicleType,
}) => {
  // if(vehicleType == "auto" || "car" || "motorcycle") {
  //     throw new Error("Invalid vehicle type");
  // }

  if (!user || !pickup || !destination || !vehicleType) {
    throw new Error("Missing required fields");
  }

  const distanceTime = await mapsService.getDistanceTime(pickup, destination);
  const fare = await getFare(pickup, destination);

  const ride = await RideSchema.create({
    user,
    pickup,
    destination,
    fare: fare[vehicleType],
    distance: distanceTime.distance.value,
    duration: distanceTime.duration.value,
  });

  return ride;
};
