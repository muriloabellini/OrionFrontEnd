
import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Transaction {
  id: number;
  type: string;
  amount: string;
  company: string;
  status: "completed" | "pending";
  icon: LucideIcon;
}

interface TransactionListProps {
  transactions: Transaction[];
  showValues: boolean;
}

export const TransactionList = ({ transactions, showValues }: TransactionListProps) => {
  const navigate = useNavigate();

  const handleViewStatement = () => {
    navigate("/statement");
  };

  return (
    <div className="transform-gpu">
      <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-white border-0">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Últimas Transações</h3>
              <p className="text-sm text-gray-500">Últimas transações realizadas</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-teal-600 hover:text-teal-700 hover:bg-teal-50 gap-2"
              onClick={handleViewStatement}
            >
              Ver Extrato
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100">
                <div className={`p-2 rounded-lg ${
                  transaction.status === 'completed' ? 'bg-emerald-50 border border-emerald-200' : 'bg-orange-50 border border-orange-200'
                }`}>
                  {React.createElement(transaction.icon, { 
                    className: `w-4 h-4 ${
                      transaction.status === 'completed' ? 'text-emerald-600' : 'text-orange-600'
                    }` 
                  })}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{transaction.type}</p>
                  <p className="text-xs text-gray-500 truncate">{transaction.company}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${
                    transaction.amount.startsWith('-') ? 'text-red-600' : 'text-emerald-600'
                  }`}>
                    {showValues ? transaction.amount : '••••••'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};
