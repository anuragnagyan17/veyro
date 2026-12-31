import React from "react";
import veyroLogo from "../assets/Veyro_logo.png";
import CaptainDetails from "../components/CaptainDetails";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import FinishRide from "../components/FinishRide";

function CaptainRiding() {

  const [FinishRidePanel, setFinishRidePanel] = useState(false);
  const finishRidePopupRef = useRef(null);
  const location = useLocation();
  const rideData = location.state?.ride;

  useGSAP(() => {
    if (FinishRidePanel) {
      gsap.to(finishRidePopupRef.current, {
        transform: "translateY(0)",
      });
    } else {
      gsap.to(finishRidePopupRef.current, {
        transform: "translateY(100%)",
      });
    }
  }, [FinishRidePanel]);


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
      <div className="h-1/5 p-6 bg-yellow-400 flex justify-between relative items-center"
      onClick={()=>{
        setFinishRidePanel(true);
      }}>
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
      <div
        ref={finishRidePopupRef}
        className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-12 rounded-t-3xl"
      >
        <FinishRide
          ride={rideData}
          setFinishRidePanel={setFinishRidePanel}
        />
      </div>
    </div>
  );
}
export default CaptainRiding;
