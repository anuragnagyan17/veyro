import React from "react";

const RidePopUp = (props) => {
  return (
    <div>
      <h5
        className="p-1 text-center absolute top-0 w-full"
        onClick={() => {
          props.setShowRidePopup(false);
        }}
      >
        <i className="text-3xl text-gray-400 ri-arrow-down-wide-fill"></i>
      </h5>
      <h3 className="font-semibold text-2xl">New Ride Available for you!</h3>

      <div className="flex items-center justify-between mt-5 p-2 bg-yellow-300 rounded-lg">
        <div className="flex items-center gap-3 ">
          <img
            className="h-12 w-12 object-cover rounded-full"
            src={props.ride?.user.profileImage}
            alt=""
          />
          <h2 className="text-lg font-medium capitalize">
            {(props.ride?.user?.fullname?.firstname ||
              props.ride?.user?.fullName?.firstName ||
              "") +
              " " +
              (props.ride?.user?.fullname?.lastname ||
                props.ride?.user?.fullName?.lastName ||
                "")}
          </h2>
        </div>
        <h5 className="text-lg font-semibold">2.2 KM away</h5>
      </div>

      <div className="flex gap-2 flex-col justify-between items-center ">
        <div className="w-full ">
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="text-2xl ri-map-pin-fill"></i>
            <div>
              <h3 className="text-lg font-medium">{props.ride?.pickup}</h3>
              <p className="text-gray-600">{props.ride?.pickupAddress}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="text-2xl ri-map-pin-add-fill"></i>
            <div>
              <h3 className="text-lg font-medium">{props.ride?.destination}</h3>
              <p className="text-gray-600">{props.ride?.dropoffAddress}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 ">
            <i className="text-2xl ri-wallet-fill"></i>
            <div>
              <h3 className="text-lg font-medium">₹{props.ride?.fare}</h3>
              <p className="text-gray-600">{props.ride?.paymentMethod}</p>
            </div>
          </div>
        </div>
        <div className="w-full flex items-center justify-between ">
          <button
            onClick={() => {
              props.setShowRidePopup(false);
            }}
            className=" mt-5 bg-gray-300 text-gray-800 mt-3 font-semibold p-3 px-10 rounded-lg"
          >
            Decline Ride
          </button>
          <button
            onClick={() => {
              props.setConfirmRidePopup(true);
              props.confirmRide();
            }}
            className="mt-5 bg-green-600 text-white font-semibold p-3 px-10 rounded-lg"
          >
            Accept Ride
          </button>
        </div>
      </div>
    </div>
  );
};
export default RidePopUp;
