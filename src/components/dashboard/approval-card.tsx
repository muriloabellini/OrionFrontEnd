
import React from "react";
import { Card } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface ApprovalCardProps {
  title: string;
  value: string;
  change: string;
  isUp: boolean;
  icon: LucideIcon;
  showValues: boolean;
}

export const ApprovalCard = ({ 
  title, 
  value, 
  change, 
  isUp, 
  icon: Icon,
  showValues 
}: ApprovalCardProps) => {
  return (
    <div className="transform-gpu">
      <Card className="p-6 hover:shadow-2xl transition-shadow duration-500 bg-[#1F1F2B]/40 border-0">
        <div className="flex items-center justify-between">
          <div className="space-y-4">
            <p className="text-sm text-gray-400 font-medium">{title}</p>
            <div className="space-y-1">
              <p className="text-4xl font-bold text-white tracking-tight">
                {showValues ? value : '••••'}
              </p>
              <div className={`flex items-center gap-1 ${
                isUp ? 'text-blue-400' : 'text-red-400'
              }`}>
                {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                <span className="text-sm font-medium">{showValues ? change : '••••'}</span>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-full bg-blue-500/5 backdrop-blur-sm ring-1 ring-blue-500/10 transition-colors duration-300">
            {React.createElement(Icon, { className: "w-6 h-6 text-blue-400/80" })}
          </div>
        </div>
      </Card>
    </div>
  );
};
