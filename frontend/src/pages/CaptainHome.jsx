import React from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import veyroLogo from "../assets/Veyro_logo.png";
import CaptainDetails from "../components/CaptainDetails";
import RidePopUp from "../components/RidePopUp";
import { useState, useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ConfirmRidePopUp from "../components/ConfirmRidePopUp";
import { SocketContext } from "../context/SocketContext";
import { useContext } from "react";
import { CaptainDataContext } from "../context/CaptainContext";

const CaptainHome = () => {
  const [showRidePopup, setShowRidePopup] = useState(false);
  const [confirmRidePopupPanel, setConfirmRidePopupPanel] = useState(false);
  const ridePopupRef = useRef(null);
  const confirmRidePopupRef = useRef(null);
  const [rideData, setRideData] = useState(null);

  const { socket } = useContext(SocketContext);
  const { captain } = useContext(CaptainDataContext);

  useEffect(() => {
    if (!captain?._id) return;

    socket.emit("join", { userType: "captain", userId: captain._id });

    const updateLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          socket.emit("update-location-captain", {
            userId: captain._id,
            location: {
              ltd: position.coords.latitude,
              lng: position.coords.longitude,
            },
          });
        });
      }
    };

    const locationInterval = setInterval(updateLocation, 10000);
    updateLocation();

    socket.on("new-ride", (data) => {
      setRideData(data);
      setShowRidePopup(true);
    });

    return () => clearInterval(locationInterval);
  }, [captain]);

  async function confirmRide() {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/rides/confirm`,
      {
        rideId: rideData._id,
        captainId: captain._id,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }

  useGSAP(() => {
    if (showRidePopup) {
      gsap.to(ridePopupRef.current, {
        transform: "translateY(0)",
      });
    } else {
      gsap.to(ridePopupRef.current, {
        transform: "translateY(100%)",
      });
    }
  }, [showRidePopup]);
  useGSAP(() => {
    if (confirmRidePopupPanel) {
      gsap.to(confirmRidePopupRef.current, {
        transform: "translateY(0)",
      });
    } else {
      gsap.to(confirmRidePopupRef.current, {
        transform: "translateY(100%)",
      });
    }
  }, [confirmRidePopupPanel]);
  return (
    <div className="h-screen">
      <div className="fixed p-3 top-0 flex items-center justify-between w-screen ">
        <img className="w-16" src={veyroLogo} alt="" />
        <Link
          to="/home"
          className=" h-10 w-10 bg-white flex items-center justify-center rounded-full"
        >
          <i className="text-xl font-medium ri-logout-box-r-line"></i>
        </Link>
      </div>
      <div className="h-3/5">
        <img
          className="w-full h-full object-cover"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3deLFwVFkIMTer5GsQ1gB2PuCAe096j-qb0UXdBdJzA&s=10"
          alt=""
        />
      </div>
      <div className="h-2/5 p-6">
        <CaptainDetails />
      </div>
      <div
        ref={ridePopupRef}
        className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-12 rounded-t-3xl"
      >
        <RidePopUp
          ride={rideData}
          setShowRidePopup={setShowRidePopup}
          setConfirmRidePopup={setConfirmRidePopupPanel}
          confirmRide={confirmRide}
        />
      </div>
      <div
        ref={confirmRidePopupRef}
        className="fixed w-full z-10 bottom-0 h-screen translate-y-full bg-white px-3 py-10 pt-12 rounded-t-3xl"
      >
        <ConfirmRidePopUp
          ride={rideData}
          setConfirmRidePopup={setConfirmRidePopupPanel}
          setShowRidePopup={setShowRidePopup}
        />
      </div>
    </div>
  );
};

export default CaptainHome;
