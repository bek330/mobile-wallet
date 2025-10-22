import React from "react";

const CardBalance: React.FC = () => {
  const maxLimit = 1500;
  const seed = 12345;
  const rnd = (seed * 9301 + 49297) % 233280;
  const cardBalance = Math.floor((rnd / 233280) * 900) + 50;
  const available = maxLimit - cardBalance;

  return (
    <div className="bg-white rounded-2xl shadow p-4 mb-3">
      <div className="text-gray-700 text-sm">Card Balance</div>
      <div className="text-2xl font-bold">${cardBalance.toFixed(2)}</div>
      <div className="text-xs text-gray-500">${available.toFixed(2)} Available</div>
      <div className="mt-2 text-green-600 text-sm">You’ve paid your balance.</div>
    </div>
  );
};

export default CardBalance;
