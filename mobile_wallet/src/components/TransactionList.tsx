import React from "react";
import transactions from "../data/transactions.json";
import TransactionItem from "./TransactionItem";

const TransactionList: React.FC = () => {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-3">
        Latest Transactions
      </h2>
      <div className="space-y-3">
        {transactions.map((txn) => (
          <TransactionItem key={txn.id} txn={txn} />
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
