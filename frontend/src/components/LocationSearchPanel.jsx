import React from "react";

const LocationSearchPanel = ({
  suggestions = [],
  setVehiclePanelOpen,
  setPanelOpen,
  setPickup,
  setDestination,
  activeField,
}) => {
  const handleSuggestionClick = (suggestionText) => {
    if (activeField === "pickup") {
      setPickup(suggestionText);
    } else if (activeField === "destination") {
      setDestination(suggestionText);
    }
    // setVehiclePanelOpen(true);
    // setPanelOpen(false);
  };

  return (
    <div>
      {suggestions.map((elem, idx) => {
        const text =
          elem?.placePrediction?.text?.text ||
          elem?.description ||
          (typeof elem === "string" ? elem : "");

        return (
          <div
            onClick={() => handleSuggestionClick(text)}
            key={idx}
            className="flex items-center justify-start my-2 border-2 border-gray-50 active:border-black p-2 rounded-xl gap-4"
          >
            <h3 className="bg-[#eeeeee] h-11 w-14 flex justify-center items-center rounded-full">
              <i className="ri-map-pin-fill text-2xl"></i>
            </h3>
            <h4 className="text-lg font-medium text-black">{text}</h4>
          </div>
        );
      })}
    </div>
  );
};

export default LocationSearchPanel;
