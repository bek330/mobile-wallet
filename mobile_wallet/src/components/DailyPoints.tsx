import React from "react";
import { calculatePoints } from "../utils/pointsUtils";

const DailyPoints: React.FC = () => {
  const today = new Date();
  const start = new Date(today.getFullYear(), 8, 1); // Sept 1
  const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const day = diff <= 0 ? 1 : diff;
  const pts = calculatePoints(day);
  const display = pts > 1000 ? `${Math.round(pts / 1000)}K` : pts.toString();

  return (
    <div className="bg-white rounded-2xl shadow p-4 mb-3">
      <div className="text-gray-700 text-sm">Daily Points</div>
      <div className="text-2xl font-bold">{display}</div>
      <div className="text-xs text-gray-500">Today’s points</div>
    </div>
  );
};

export default DailyPoints;
