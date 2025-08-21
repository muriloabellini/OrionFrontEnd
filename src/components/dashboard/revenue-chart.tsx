
import React from "react";
import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface RevenueData {
  name: string;
  pix: number;
  cartao: number;
  boleto: number;
}

interface RevenueChartProps {
  data: RevenueData[];
  showValues: boolean;
}

export const RevenueChart = ({ data, showValues }: RevenueChartProps) => {
  const formatValue = (value: number) => {
    return showValues ? `R$ ${value.toLocaleString()}` : '•••••';
  };

  return (
    <div className="transform-gpu">
      <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-white border-0">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Evolução do Faturamento</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={showValues ? data : data.map(d => ({
                  name: d.name,
                  pix: 0,
                  cartao: 0,
                  boleto: 0
                }))}
                margin={{
                  top: 5,
                  right: 10,
                  left: 10,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,163,175,0.3)" />
                <XAxis 
                  dataKey="name" 
                  stroke="rgb(107,114,128)"
                  tick={{ fill: 'rgb(107,114,128)' }}
                />
                <YAxis 
                  stroke="rgb(107,114,128)"
                  tick={{ fill: 'rgb(107,114,128)' }}
                  tickFormatter={(value) => showValues ? `R$ ${(value / 1000)}k` : '•••'}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white',
                    border: '1px solid rgb(229,231,235)',
                    borderRadius: '8px',
                    color: 'rgb(17,24,39)'
                  }}
                  itemStyle={{ color: 'rgb(17,24,39)' }}
                  labelStyle={{ color: 'rgb(107,114,128)' }}
                  formatter={(value) => [formatValue(value as number), '']}
                />
                <Line 
                  type="monotone" 
                  dataKey="cartao" 
                  stroke="#059669" 
                  strokeWidth={2}
                  dot={false}
                  name="Cartão"
                />
                <Line 
                  type="monotone" 
                  dataKey="pix" 
                  stroke="#0d9488" 
                  strokeWidth={2}
                  dot={false}
                  name="PIX"
                />
                <Line 
                  type="monotone" 
                  dataKey="boleto" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={false}
                  name="Boleto"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>
    </div>
  );
};
