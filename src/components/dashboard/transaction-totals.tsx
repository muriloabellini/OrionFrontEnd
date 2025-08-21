
import React from "react";
import { ChartType } from "./chart-config";

interface TransactionTotalsProps {
  chartType: ChartType;
  showValues: boolean;
  onCardClick: (type: ChartType) => void;
}

export const TransactionTotals = ({ chartType, showValues, onCardClick }: TransactionTotalsProps) => {
  const depositsTotal = showValues ? "R$ 428.933,95" : "•••••••";
  const withdrawalsTotal = showValues ? "R$ 436.100,29" : "•••••••";

  const handleCardClick = (type: ChartType) => {
    if (type === 'deposits' && chartType === 'deposits') {
      onCardClick('both');
    } else if (type === 'withdrawals' && chartType === 'withdrawals') {
      onCardClick('both');
    } else {
      onCardClick(type);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <div 
        className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
          chartType === 'deposits' 
            ? 'bg-white border-gray-300 shadow-md' 
            : chartType === 'both'
            ? 'bg-white border-gray-200 shadow-sm'
            : 'bg-gray-50 border-gray-200 hover:bg-gray-100 hover:shadow-sm opacity-60'
        }`}
        onClick={() => handleCardClick('deposits')}
      >
        <div className="flex items-center gap-2 mb-1">
          <p className="text-sm text-gray-600 font-medium">Entradas</p>
        </div>
        <p className="text-2xl font-bold text-gray-900">{depositsTotal}</p>
        {chartType === 'deposits' && (
          <p className="text-xs text-emerald-500 font-medium mt-1">Exibindo apenas entradas</p>
        )}
      </div>
      <div 
        className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
          chartType === 'withdrawals' 
            ? 'bg-white border-gray-300 shadow-md' 
            : chartType === 'both'
            ? 'bg-white border-gray-200 shadow-sm'
            : 'bg-gray-50 border-gray-200 hover:bg-gray-100 hover:shadow-sm opacity-60'
        }`}
        onClick={() => handleCardClick('withdrawals')}
      >
        <div className="flex items-center gap-2 mb-1">
          <p className="text-sm text-gray-600 font-medium">Saídas</p>
        </div>
        <p className="text-2xl font-bold text-gray-900">{withdrawalsTotal}</p>
        {chartType === 'withdrawals' && (
          <p className="text-xs text-red-500 font-medium mt-1">Exibindo apenas saídas</p>
        )}
      </div>
    </div>
  );
};
