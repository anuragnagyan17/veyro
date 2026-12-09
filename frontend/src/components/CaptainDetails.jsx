import React from "react";

const CaptainDetails = () => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-start gap-3">
          <img
            className="h-10 w-10 object-cover rounded-full"
            src="https://plus.unsplash.com/premium_photo-1689551670902-19b441a6afde?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt=""
          />
          <h4 className="text-lg font-medium">Hrashi Patel</h4>
        </div>
        <div className="text-center">
          <h4 className="text-xl font-semibold">$142.20</h4>
          <p className="text-sm font-medium text-gray-600">Earned</p>
        </div>
      </div>
      <div className="flex items-start justify-evenly mt-5 p-3 bg-gray-100 rounded-xl gap-8">
        <div className="text-center">
          <i className="text-2xl ri-timer-2-line"></i>
          <h5 className="text-lg font-medium">10.2</h5>
          <p className="text-sm text-gray-600">Hrs Online</p>
        </div>
        <div className="text-center">
          <i className="text-2xl ri-speed-up-fill"></i>
          <h5 className="text-lg font-medium">34</h5>
          <p className="text-sm text-gray-600">Per Hour</p>
        </div>
        <div className="text-center">
          <i className="text-2xl ri-booklet-line"></i>
          <h5 className="text-lg font-medium">67</h5>
          <p className="text-sm text-gray-600">Trips</p>
        </div>
      </div>
    </div>
  );
};
export default CaptainDetails;
