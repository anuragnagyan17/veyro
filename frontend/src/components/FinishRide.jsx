import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FinishRide = (props) => {
  const Navigate = useNavigate();
  async function endRide() {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/rides/end-ride`,
      {
        rideId: props.ride._id,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    if (response.status === 200) {
      props.setFinishRidePanel(false);
      Navigate("/captain-home");
    }
  }

  return (
    <div>
      <h5
        className="fixed p-3 top-0 flex items-center justify-center w-screen "
        onClick={() => {
          //   props.setShowRidePopup(true);
          props.setFinishRidePanel(false);
        }}
      >
        <i className="text-3xl text-gray-400 ri-arrow-down-wide-fill"></i>
      </h5>
      <h3 className="font-semibold text-2xl">Finish this Ride</h3>

      <div className="flex items-center justify-between mt-5 p-4 border-yellow-400 border-2  bg-yellow-300 rounded-lg">
        <div className="flex items-center gap-3 ">
          <img
            className="h-12 w-12 object-cover rounded-full"
            src="https://plus.unsplash.com/premium_photo-1689551670902-19b441a6afde?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt=""
          />
          <h2 className="text-lg font-medium capitalize">
            {(props.ride?.user?.fullname?.firstname || "") +
              " " +
              (props.ride?.user?.fullname?.lastname || "")}
          </h2>
        </div>
        <h5 className="text-lg font-semibold">2.2 KM away</h5>
      </div>

      <div className="flex gap-2 flex-col justify-between items-center ">
        <div className="w-full ">
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="text-2xl ri-map-pin-fill"></i>
            <div>
              <h3 className="text-lg font-medium">562/11-A</h3>
              <p className="text-gray-600">{props.ride?.pickup}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="text-2xl ri-map-pin-add-fill"></i>
            <div>
              <h3 className="text-lg font-medium">671/32-B</h3>
              <p className="text-gray-600">{props.ride?.destination}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 ">
            <i className="text-2xl ri-wallet-fill"></i>
            <div>
              <h3 className="text-lg font-medium">₹{props.ride?.fare}</h3>
              <p className="text-gray-600">Cash Payment</p>
            </div>
          </div>
        </div>
        <div className="w-full mt-5">
          <button
            onClick={endRide}
            className="w-full bg-green-600 mt-5 flex items-center justify-center text-white font-semibold p-2 rounded-lg"
          >
            Complete Ride
          </button>

          <p className="text-gray-500 mt-6 text-xs text-center">
            click on finish ride if you have completed the payment.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinishRide;
