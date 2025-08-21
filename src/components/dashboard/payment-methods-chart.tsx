import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const paymentMethodsData = [
  { name: 'Pix', value: 67, color: '#10b981' },
  { name: 'Cartão de Crédito', value: 33, color: '#3b82f6' },
  { name: 'Boleto', value: 0, color: '#6b7280' }
];

export const PaymentMethodsChart = () => {
  return (
    <Card className="border-0 shadow-md bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
          Métodos de Pagamento
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {paymentMethodsData.map((method) => (
            <div key={method.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-4 h-4 rounded-sm" 
                  style={{ backgroundColor: method.color }}
                ></div>
                <span className="text-sm font-medium text-gray-700">{method.name}</span>
              </div>
              <span className="text-sm font-bold text-gray-900">{method.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};