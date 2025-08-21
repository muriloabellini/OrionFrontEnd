import React from "react";
import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ConversionData {
  title: string;
  percentage: number;
  color: string;
  salesCount: number;
}

interface UnifiedConversionCardProps {
  showValues: boolean;
  pixData: ConversionData;
  cardData: ConversionData;
}

export const UnifiedConversionCard = ({ showValues, pixData, cardData }: UnifiedConversionCardProps) => {
  const createData = (percentage: number) => [
    { name: 'Convertido', value: percentage },
    { name: 'Não convertido', value: 100 - percentage }
  ];

  const renderConversion = (data: ConversionData) => {
    const chartData = createData(data.percentage);
    const COLORS = [data.color, '#e5e7eb'];

    return (
      <div className="flex items-center gap-2">
        <div className="w-10 h-10">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={12}
                outerRadius={20}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-0">
          <h4 className="text-xs font-medium text-gray-600">{data.title}</h4>
          <p className="text-lg font-bold text-gray-900">
            {showValues ? `${data.percentage}%` : '••%'}
          </p>
          <p className="text-xs text-gray-500">
            {showValues ? `${data.salesCount} vendas` : '••• vendas'}
          </p>
        </div>
      </div>
    );
  };

  return (
    <Card className="p-3 hover:shadow-lg transition-shadow duration-300 bg-white">
      <div className="space-y-3">
        {renderConversion(pixData)}
        {renderConversion(cardData)}
      </div>
    </Card>
  );
};