import React from "react";
import CardBalance from "../components/CardBalance";
import DailyPoints from "../components/DailyPoints";
import TransactionList from "../components/TransactionList";
import transactions from "../data/transactions.json";

const TransactionsList: React.FC = () => {
  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <CardBalance />
      <DailyPoints />
      <TransactionList transactions={transactions} />
    </div>
  );
};

export default TransactionsList;
