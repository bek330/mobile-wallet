import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCreditCard, faShoppingBag, faAppleAlt, faCoffee } from "@fortawesome/free-solid-svg-icons";

export type Transaction = {
  id: number;
  type?: string;
  amount: number;
  transactionName: string;
  transactionDescription?: string;
  date: string;
  pending?: boolean;
  authorizedUser?: string;
  status?: string;
  card?: string;
};

const formatAmount = (amount: number) => {
  const sign = amount >= 0 ? "+" : "-";
  return `${sign}$${Math.abs(amount).toFixed(2)}`;
};

const TransactionItem: React.FC<{ txn: Transaction }> = ({ txn }) => {
  const navigate = useNavigate();
  const icons = [faCreditCard, faShoppingBag, faAppleAlt, faCoffee];
  const randomIcon = icons[txn.id % icons.length];

  return (
    <div
      onClick={() => navigate(`/transaction/${txn.id}`)}
      className="flex items-center justify-between bg-white rounded-xl shadow p-3 mb-2 cursor-pointer"
    >
      <div className="flex items-center space-x-3">
        <div className="bg-gray-800 text-white p-2 rounded-lg">
          <FontAwesomeIcon icon={randomIcon} />
        </div>
        <div>
          <div className="font-semibold text-sm">{txn.transactionName}</div>
          <div className="text-xs text-gray-500">
            {txn.pending ? `Pending - ${txn.transactionDescription}` : txn.transactionDescription}
          </div>
        </div>
      </div>
      <div className="font-semibold text-sm">{formatAmount(txn.amount)}</div>
    </div>
  );
};

export default TransactionItem;
