
import React from "react";
import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FinancialCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  iconColor: string;
  bgColor: string;
  showValues: boolean;
  showBorder?: boolean;
}

export const FinancialCard = ({ 
  title, 
  value, 
  icon: Icon,
  iconColor,
  bgColor,
  showValues,
  showBorder = true
}: FinancialCardProps) => {
  const borderClasses = showBorder ? `border-l-4 border-l-gray-200` : 'border-0';

  return (
    <div className="transform-gpu">
      <Card className={`p-6 hover:shadow-lg transition-shadow duration-300 bg-white ${borderClasses}`}>
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-900 tracking-tight">
              {showValues ? value : '••••••'}
            </p>
          </div>
          <div className={`p-3 rounded-lg ${bgColor} transition-colors duration-300`}>
            {React.createElement(Icon, { className: `w-5 h-5 ${iconColor}` })}
          </div>
        </div>
      </Card>
    </div>
  );
};
