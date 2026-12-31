import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useContext } from "react";
import { SocketContext } from "../context/SocketContext";

const Riding = () => {
  const location = useLocation();
  const { ride } = location.state || {};
  const { socket } = useContext(SocketContext);
  const navigate = useNavigate();

  socket.on("ride-ended", () => {
    navigate("/home");
  });

  return (
    <div className="h-screen">
      <Link
        to="/home"
        className="fixed right-5 top-5 h-10 w-10 bg-white flex items-center justify-center rounded-full"
      >
        <i className="text-xl font-medium ri-home-4-line"></i>
      </Link>
      <div className="h-1/2">
        <img
          className="w-full h-full object-cover"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3deLFwVFkIMTer5GsQ1gB2PuCAe096j-qb0UXdBdJzA&s=10"
          alt=""
        />
      </div>
      <div className="h-1/2 p-4">
        <div className="flex items-center justify-between">
          <img
            className="h-16"
            src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=851/height=638/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8yYTlmZTg3My0xZjE2LTRjODktYmE0MS0yNzEyMjExMzgwYTkucG5n"
            alt=""
          />
          <div className="text-right flex flex-col space-y-1">
            <h2 className="text-lg font-medium capitalize">
              {ride?.captain?.fullname?.firstname}{" "}
              {ride?.captain?.fullname?.lastname}
            </h2>
            <h4 className="text-xl font-semibold -mt-1 -mb-1 ">
              {ride?.captain?.vehicle?.plate}
            </h4>
            <p className="text-sm text-gray-600 capitalize">
              {ride?.captain?.vehicle?.vehicleType}
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-col justify-between items-center ">
          <div className="w-full ">
            <div className="flex items-center gap-5 p-3 border-b-2">
              <i className="text-2xl ri-map-pin-add-fill"></i>
              <div>
                <h3 className="text-lg font-medium">671/32-B</h3>
                <p className="text-gray-600">{ride?.destination}</p>
              </div>
            </div>
            <div className="flex items-center gap-5 p-3 ">
              <i className="text-2xl ri-wallet-fill"></i>
              <div>
                <h3 className="text-lg font-medium">₹{ride?.fare}</h3>
                <p className="text-gray-600">Cash Payment</p>
              </div>
            </div>
          </div>
        </div>
        <button className="w-full bg-green-600 text-white font-semibold p-2 rounded-lg text-center mx-auto mt-6">
          Make a Payment
        </button>
      </div>
    </div>
  );
};
export default Riding;
