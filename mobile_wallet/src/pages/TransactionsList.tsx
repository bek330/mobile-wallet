import React from "react";
import CardBalance from "../components/CardBalance";
import DailyPoints from "../components/DailyPoints";
import NoPaymentDue from "../components/NoPaymentDue";
import TransactionList from "../components/TransactionList";

const TransactionsPage: React.FC = () => {
  return (
    <div className="p-4 space-y-6 bg-gray-50 min-h-screen">
      {/* Top Section */}
      <div className="grid grid-cols-3 gap-4">
        {/* Left Column: Card Balance + Daily Points */}
        <div className="col-span-2 flex flex-col gap-4">
          <CardBalance />
          <DailyPoints />
        </div>

        {/* Right Column: No Payment Due */}
        <NoPaymentDue />
      </div>

      {/* Transactions Section */}
      <TransactionList />
    </div>
  );
};

export default TransactionsPage;
