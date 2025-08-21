import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const dailySalesData = [
  { date: '17/06', pix: 45000, credito: 32000, boleto: 18000, total: 0 },
  { date: '19/06', pix: 52000, credito: 38000, boleto: 22000, total: 0 },
  { date: '21/06', pix: 48000, credito: 35000, boleto: 20000, total: 0 },
  { date: '23/06', pix: 58000, credito: 42000, boleto: 25000, total: 0 },
  { date: '25/06', pix: 55000, credito: 40000, boleto: 23000, total: 0 },
  { date: '27/06', pix: 62000, credito: 45000, boleto: 28000, total: 0 },
  { date: '29/06', pix: 59000, credito: 43000, boleto: 26000, total: 0 },
  { date: '01/07', pix: 68000, credito: 48000, boleto: 30000, total: 0 },
  { date: '03/07', pix: 70600, credito: 41496, boleto: 29103, total: 0 },
  { date: '05/07', pix: 72000, credito: 52000, boleto: 32000, total: 0 },
  { date: '07/07', pix: 75000, credito: 55000, boleto: 35000, total: 0 },
  { date: '09/07', pix: 78000, credito: 58000, boleto: 38000, total: 0 },
  { date: '11/07', pix: 82000, credito: 62000, boleto: 42000, total: 0 },
  { date: '13/07', pix: 85000, credito: 65000, boleto: 45000, total: 0 },
  { date: '15/07', pix: 88000, credito: 68000, boleto: 48000, total: 0 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 text-white p-3 rounded-lg shadow-lg border-0">
        <p className="font-semibold text-sm mb-2">{label}</p>
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              <div 
                className="w-3 h-3 rounded-sm" 
                style={{ backgroundColor: entry.color }}
              />
              <span>R$ {entry.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export const DailySalesChart = () => {
  return (
    <Card className="border-0 shadow-sm bg-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-5 bg-blue-500 rounded-full"></div>
          Vendas Diárias
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailySalesData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id="pixGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="creditoGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#059669" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="boletoGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#047857" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#047857" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false}
                tick={{ fontSize: 11, fill: '#6b7280' }}
              />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="pix"
                stackId="1"
                stroke="#10b981"
                fill="url(#pixGradient)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="credito"
                stackId="1"
                stroke="#059669"
                fill="url(#creditoGradient)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="boleto"
                stackId="1"
                stroke="#047857"
                fill="url(#boletoGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};