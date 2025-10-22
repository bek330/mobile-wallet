import React from "react";
import { useParams } from "react-router-dom";
import transactions from "../data/transactions.json";
import { displayDate } from "../utils/dateUtils";

type Transaction = {
  id: number;
  type: string;
  amount: number;
  transactionName: string;
  transactionDescription: string;
  date: string;
  pending: boolean;
  authorizedUser?: string;
  card?: string;
};

const TransactionDetail: React.FC = () => {
  const { id } = useParams();
  const txn = (transactions as Transaction[]).find((t) => t.id.toString() === id);
  if (!txn) return <div className="p-4">Transaction not found</div>;

  const formatAmount = (amount: number) => {
    const sign = amount >= 0 ? "+" : "-";
    return `${sign}$${Math.abs(amount).toFixed(2)}`;
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen text-center">
      <div className="text-4xl font-bold mb-4">{formatAmount(txn.amount)}</div>
      <div className="text-gray-500 mb-6">{txn.transactionName}</div>
      <div className="bg-white rounded-2xl shadow p-4 text-left max-w-md mx-auto">
        <div className="text-sm text-gray-700 mb-2">
          Status: {txn.pending ? "Pending" : "Approved"}
        </div>
        {txn.authorizedUser && (
          <div className="text-sm text-gray-700 mb-2">Authorized User: {txn.authorizedUser}</div>
        )}
        <div className="text-sm text-gray-700 mb-2">Date: {displayDate(txn.date)}</div>
        <div className="text-sm text-gray-700 mb-2">Card: {txn.card || "RBC Bank Debit Card"}</div>
        <div className="text-sm text-gray-700">Description: {txn.transactionDescription || "-"}</div>
      </div>
    </div>
  );
};

export default TransactionDetail;
