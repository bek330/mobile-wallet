import React from "react";
import { Check } from "lucide-react";

const NoPaymentDue: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 className="text-gray-500 text-sm font-medium mb-1">
          No Payment Due
        </h3>
        <p className="text-sm text-gray-600">
          You’ve paid your September balance.
        </p>
      </div>
      <div className="flex justify-end items-end h-full">
        <div className="bg-gray-100 rounded-full p-3">
          <Check size={28} className="text-gray-700" />
        </div>
      </div>
    </div>
  );
};

export default NoPaymentDue;
