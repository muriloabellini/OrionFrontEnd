
import React from "react";
import { Card } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, ChartLine } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface RevenueCardProps {
  title: string;
  value: string;
  change: string;
  isUp: boolean;
  secondaryValue: string;
  icon: LucideIcon;
  showValues: boolean;
}

export const RevenueCard = ({ 
  title, 
  value, 
  change, 
  isUp, 
  secondaryValue, 
  icon: Icon,
  showValues 
}: RevenueCardProps) => {
  return (
    <div className="transform-gpu">
      <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-white border-0">
        <div className="flex items-center justify-between">
          <div className="space-y-4">
            <p className="text-sm text-gray-600 font-medium">{title}</p>
            <div className="space-y-1">
              <p className="text-4xl font-bold text-gray-900 tracking-tight">
                {showValues ? value : '••••••'}
              </p>
              <div className={`flex items-center gap-1 ${
                isUp ? 'text-green-600' : 'text-red-600'
              }`}>
                {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                <span className="text-sm font-medium">{showValues ? change : '••••'}</span>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-full bg-blue-50 border border-blue-100 transition-colors duration-300">
            {React.createElement(Icon, { className: "w-6 h-6 text-blue-600" })}
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChartLine className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-600">
                Total de transações
              </span>
            </div>
            <span className="text-sm font-medium text-gray-900">
              {showValues ? secondaryValue : '••• transações'}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};
