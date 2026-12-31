const RideSchema = require("../models/ride.model");
const captainModel = require("../models/captain.model");
const { sendMessageToSocketId } = require("../socket");
const mapsService = require("./maps.service");
const crypto = require("crypto");

async function getFare(pickup, destination) {
  if (!pickup || !destination) {
    throw new Error("Pickup and destination are required");
  }

  const distanceTime = await mapsService.getDistanceTime(pickup, destination);

  const baseFare = {
    auto: 30,
    car: 50,
    bike: 20,
  };

  const perKmRate = {
    auto: 10,
    car: 15,
    bike: 8,
  };

  const perMinuteRate = {
    auto: 2,
    car: 3,
    bike: 1.5,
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
    bike: Math.round(
      baseFare.bike +
        distanceKm * perKmRate.bike +
        durationMinutes * perMinuteRate.bike,
    ),
  };

  return fare;
}

module.exports.getFare = getFare;

function getOtp(num) {
  function generateOtp(num) {
    const otp = crypto
      .randomInt(Math.pow(10, num - 1), Math.pow(10, num))
      .toString();
    return otp;
  }
  return generateOtp(num);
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
    otp: getOtp(4),
    fare: fare[vehicleType],
    distance: distanceTime.distance.value,
    duration: distanceTime.duration.value,
  });

  return ride;
};

module.exports.confirmRide = async (rideId, captainId) => {
  if (!rideId) {
    throw new Error("Ride id is required");
  }

  await RideSchema.findOneAndUpdate(
    {
      _id: rideId,
    },
    {
      status: "accepted",
      captain: captainId,
    },
  );

  const ride = await RideSchema.findOne({
    _id: rideId,
  })
    .populate("user")
    .populate("captain")
    .select("+otp");

  if (!ride) {
    throw new Error("Captain id is required");
  }

  return ride;
};

module.exports.startRide = async (rideId, otp, captain) => {
  if (!rideId || !otp) {
    throw new Error("Ride id and otp are required");
  }

  const ride = await RideSchema.findOne({
    _id: rideId,
  })
    .populate("user")
    .populate("captain")
    .select("+otp");

  if (!ride) {
    throw new Error("Ride not found");
  }

  if (ride.status !== "accepted") {
    throw new Error("Ride is not accepted yet");
  }

  if (ride.otp !== otp) {
    throw new Error("Invalid otp");
  }

  await RideSchema.findOneAndUpdate(
    {
      _id: rideId,
    },
    {
      status: "ongoing",
    },
  );

  sendMessageToSocketId(ride.user.socketId, {
    event: "ride-started",
    data: ride,
  });

  return ride;
};

module.exports.endRide = async (rideId, captain) => {
  if (!rideId) {
    throw new Error("Ride id is required");
  }

  const ride = await RideSchema.findOne({
    _id: rideId,
    captain: captain._id,
  })
    .populate("user")
    .populate("captain")
    .select("+otp");

  if (!ride) {
    throw new Error("Ride not found");
  }

  if (ride.status !== "ongoing") {
    throw new Error("Ride is not ongoing");
  }

  await RideSchema.findOneAndUpdate(
    {
      _id: rideId,
    },
    {
      status: "completed",
    },
  );

  const hoursAdded = Number(((ride.duration || 0) / 3600).toFixed(2));
  await captainModel.findByIdAndUpdate(captain._id, {
    $inc: {
      totalEarnings: ride.fare || 0,
      totalTrips: 1,
      hoursOnline: hoursAdded,
    },
  });

  return ride;
};
