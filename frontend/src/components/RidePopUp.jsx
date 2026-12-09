import React from "react";

const RidePopUp = () => {
  return (
    <div>
      <h5
        className="p-1 text-center absolute top-0 w-full"
        onClick={() => {
          props.setConfirmRidePanel(false);
        }}
      >
        <i className="text-3xl text-gray-400 ri-arrow-down-wide-fill"></i>
      </h5>
      <h3 className="font-semibold text-2xl">New Ride Available for you!</h3>

      <div className="flex items-center justify-between mt-5 p-2 bg-yellow-300 rounded-lg">
        <div className="flex items-center gap-3 ">
          <img
            className="h-12 w-12 object-cover rounded-full"
            src="https://plus.unsplash.com/premium_photo-1689551670902-19b441a6afde?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt=""
          />
          <h2 className="text-lg font-medium">Hashi Patel</h2>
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
          <button
            onClick={() => {
              props.setVehicleFound(true);
              props.setConfirmRidePanel(false);
              props.setVehiclePanelOpen(false);
            }}
            className="w-full bg-green-600 text-white font-semibold p-2 rounded-lg"
          >
            Confirm Ride
          </button>
          <button
            onClick={() => {
              props.setVehicleFound(true);
              props.setConfirmRidePanel(false);
              props.setVehiclePanelOpen(false);
            }}
            className="w-full bg-gray-300 text-gray-800 mt-3 font-semibold p-2 rounded-lg"
          >
            Decline Ride
          </button>
        </div>
      </div>
    </div>
  );
};
export default RidePopUp;
