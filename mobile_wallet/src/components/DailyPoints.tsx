import React from "react";

const DailyPoints: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm flex flex-col justify-center">
      <h3 className="text-gray-500 text-sm font-medium mb-1">Daily Points</h3>
      <p className="text-2xl font-semibold text-gray-900">456K</p>
    </div>
  );
};

export default DailyPoints;
