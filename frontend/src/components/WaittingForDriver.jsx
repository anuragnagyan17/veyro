import React from "react";

const WaittingForDriver = (props) => {
  return (
    <div>
      <h5
        className="p-1 text-center absolute top-0 w-full"
        onClick={() => {
          props.setWaitingForDriver(false);
        }}
      >
        <i className="text-3xl text-gray-400 ri-arrow-down-wide-fill"></i>
      </h5>
      <div className="flex item-center justfy-between">
        <img
          className="h-20"
          src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=851/height=638/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8yYTlmZTg3My0xZjE2LTRjODktYmE0MS0yNzEyMjExMzgwYTkucG5n"
          alt=""
        />
        <div className="text-right flex  flex-col space-y-1 absolute right-5">
          <h2 className="text-lg font-medium">Anurag</h2>
          <h4 className="text-xl fornt-semibold -mt-1 -mb-1 ">
            Appolo-345UPO929
          </h4>
          <p className="text-sm text-gray-600">Maruti suzuki</p>
        </div>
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
      </div>
    </div>
  );
};

export default WaittingForDriver;
