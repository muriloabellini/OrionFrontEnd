import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

const installmentsData = [
  { name: '1x', value: 85 },
  { name: '2x', value: 65 },
  { name: '3x', value: 55 },
  { name: '4x', value: 45 },
  { name: '5x', value: 35 },
  { name: '6x', value: 25 },
  { name: '7x', value: 20 },
  { name: '8x', value: 15 },
  { name: '9x', value: 10 },
  { name: '10x', value: 8 },
  { name: '11x', value: 5 },
  { name: '12x', value: 3 }
];

export const InstallmentsChart = () => {
  return (
    <Card className="border-0 shadow-md bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
          Parcelas no Cartão
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={installmentsData} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false}
                tick={{ fontSize: 12, fill: '#6b7280' }}
              />
              <YAxis hide />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {installmentsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill="#3b82f6" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Acompanhe a quantidade de vendas parceladas 📊
        </p>
      </CardContent>
    </Card>
  );
};