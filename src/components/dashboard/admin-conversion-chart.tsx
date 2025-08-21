import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ConversionItemProps {
  method: string;
  percentage: number;
  color: string;
}

const ConversionItem = ({ method, percentage, color }: ConversionItemProps) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
      <div className="relative w-14 h-14 mb-2">
        <svg className="w-14 h-14 transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300 ease-in-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-gray-900">{percentage}%</span>
        </div>
      </div>
      <h3 className="text-sm font-semibold text-gray-900 mb-1">{method}</h3>
      <p className="text-xs text-gray-500">Conversão</p>
    </div>
  );
};

const conversionData = [
  { method: "Boleto", percentage: 0, color: "#047857" },
  { method: "PIX", percentage: 24.5, color: "#10b981" },
  { method: "Cartão", percentage: 67.2, color: "#059669" },
];

export const AdminConversionChart = () => {
  return (
    <Card className="border-0 shadow-md bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-6 bg-green-500 rounded-full"></div>
          Taxa de Conversão
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {conversionData.map((item) => (
            <ConversionItem
              key={item.method}
              method={item.method}
              percentage={item.percentage}
              color={item.color}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};