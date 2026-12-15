import React from "react";
import { Link } from "react-router-dom";
import CaptainRiding from "../pages/CaptainRiding";
import { useState } from "react";

const ConfirmRidePopUp = (props) => {

  const[otp, setOtp] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    
  }


  return (
    <div>
      <h5
        className="p-1 text-center absolute top-0 w-full"
        onClick={() => {
          //   props.setShowRidePopup(true);
          props.setConfirmRidePopup(false);
        }}
      >
        <i className="text-3xl text-gray-400 ri-arrow-down-wide-fill"></i>
      </h5>
      <h3 className="font-semibold text-2xl">Confirm this Ride to start</h3>

      <div className="flex items-center justify-between mt-5 p-2 bg-yellow-300 rounded-lg">
        <div className="flex items-center gap-3 ">
          <img
            className="h-12 w-12 object-cover rounded-full"
            src="https://plus.unsplash.com/premium_photo-1689551670902-19b441a6afde?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt=""
          />
          <h2 className="text-lg font-medium">Luchan Patel</h2>
        </div>
        <h5 className="text-lg font-semibold">2.2 KM away</h5>
      </div>

      <div className="flex gap-2 flex-col justify-between items-center ">
        <div className="w-full ">
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="text-2xl ri-map-pin-fill"></i>
            <div>
              <h3 className="text-lg font-medium">562/11-A</h3>
              <p className="text-gray-600">Kamkaria talab, Bhopal</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="text-2xl ri-map-pin-add-fill"></i>
            <div>
              <h3 className="text-lg font-medium">671/32-B</h3>
              <p className="text-gray-600">Ghutal Talab, Bhopal</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 ">
            <i className="text-2xl ri-wallet-fill"></i>
            <div>
              <h3 className="text-lg font-medium">$145.20</h3>
              <p className="text-gray-600">Cash Payment</p>
            </div>
          </div>
        </div>
        <div className="w-full mt-5">
          <form onSubmit={() => props.handleConfirmRide()}>
            <input type="text"  onChange={(e) => setOtp(e.target.value)} value={otp}
            className="bg-[#eeeeee] px-13 py-2 text-lg rounded-lg w-full mt-3 placeholder:text-center font-semibold tracking-wider"
            placeholder='Enter OTP' />
            
            <Link
            to="/captain-riding"
            className="w-full bg-green-600 mt-5 flex items-center justify-center text-white font-semibold p-2 rounded-lg"
          >
            Confirm Ride
          </Link>
          <button
            onClick={() => {
              props.setConfirmRidePopup(false);
              props.setShowRidePopup(false);
            }}
            className="w-full bg-red-600 text-white mt-3 font-semibold p-2 rounded-lg"
          >
            Cancel Ride
          </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConfirmRidePopUp;
