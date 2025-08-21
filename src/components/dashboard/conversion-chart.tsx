
import React from "react";
import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ConversionChartProps {
  title: string;
  percentage: number;
  showValues: boolean;
  color: string;
  salesCount?: number;
}

export const ConversionChart = ({ title, percentage, showValues, color, salesCount }: ConversionChartProps) => {
  const data = [
    { name: 'Convertido', value: percentage },
    { name: 'Não convertido', value: 100 - percentage }
  ];

  const COLORS = [color, '#e5e7eb'];

  return (
    <Card className="p-2 hover:shadow-lg transition-shadow duration-300 bg-white">
      <div className="space-y-1">
        <h3 className="text-xs font-medium text-gray-600">{title}</h3>
        <div className="flex items-center gap-2">
          <div className="w-10 h-10">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={12}
                  outerRadius={20}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-0">
            <p className="text-lg font-bold text-gray-900">
              {showValues ? `${percentage}%` : '••%'}
            </p>
            <p className="text-xs text-gray-500">
              {salesCount ? `${salesCount} vendas` : 'Taxa de conversão'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};
