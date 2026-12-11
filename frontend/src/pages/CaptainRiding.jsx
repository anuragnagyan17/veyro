import React from "react";
import veyroLogo from "../assets/Veyro_logo.png";
import CaptainDetails from "../components/CaptainDetails";
import { Link } from "react-router-dom";

function CaptainRiding() {
  return (
    <div className="h-screen relative">
      <div className="fixed p-3 top-0 flex items-center justify-between w-screen ">
        <img className="w-16" src={veyroLogo} alt="" />
        <Link
          to="/home"
          className=" h-10 w-10 bg-white flex items-center justify-center rounded-full"
        >
          <i className="text-xl font-medium ri-logout-box-r-line"></i>
        </Link>
      </div>
      <div className="h-4/5">
        <img
          className="w-full h-full object-cover"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3deLFwVFkIMTer5GsQ1gB2PuCAe096j-qb0UXdBdJzA&s=10"
          alt=""
        />
      </div>
      <div className="h-1/5 p-6 bg-yellow-400 flex justify-between relative items-center">
        <h5
          className="p-1 text-center absolute top-0 w-[95%] left-2%"
          onClick={() => {}}
        >
          <i className="text-3xl text-gray-800 ri-arrow-up-wide-fill"></i>
        </h5>
        <h4 className="text-xl font-semibold">4 KM away</h4>
        <button className="bg-green-600 text-white font-semibold p-3 px-10 rounded-lg">
          Complete Ride
        </button>
      </div>
    </div>
  );
}
export default CaptainRiding;
