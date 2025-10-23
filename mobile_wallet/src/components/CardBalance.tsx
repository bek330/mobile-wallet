import React from "react";

const CardBalance: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
      <h3 className="text-gray-500 text-sm font-medium mb-1">Card Balance</h3>
      <p className="text-2xl font-semibold text-gray-900">$17.30</p>
      <p className="text-sm text-gray-500">$1,482.70 Available</p>
    </div>
  );
};

export default CardBalance;
