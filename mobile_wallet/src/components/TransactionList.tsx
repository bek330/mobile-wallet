import React from "react";
import TransactionItem, { type Transaction } from "./TransactionItem";

interface Props {
  transactions: Transaction[];
}

const TransactionList: React.FC<Props> = ({ transactions }) => (
  <div className="mt-4">
    <h3 className="text-gray-700 mb-2 font-semibold">Latest Transactions</h3>
    {transactions.slice(0, 10).map((txn) => (
      <TransactionItem key={txn.id} txn={txn} />
    ))}
  </div>
);

export default TransactionList;
