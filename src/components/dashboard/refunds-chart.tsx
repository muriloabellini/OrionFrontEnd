import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const refundsData = [
  { name: 'Chargebacks', value: 10, color: '#ef4444' },
  { name: 'Reembolsos', value: 3, color: '#f59e0b' },
  { name: 'Pré-Chargebacks', value: 10, color: '#8b5cf6' }
];

export const RefundsChart = () => {
  return (
    <Card className="border-0 shadow-md bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
          Reembolsos no Período
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {refundsData.map((refund) => (
            <div key={refund.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-4 h-4 rounded-sm" 
                  style={{ backgroundColor: refund.color }}
                ></div>
                <span className="text-sm font-medium text-gray-700">{refund.name}</span>
              </div>
              <span className="text-sm font-bold text-gray-900">{refund.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};