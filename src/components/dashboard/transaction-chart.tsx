
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { DateRange } from "react-day-picker";
import { ChartContainer } from "@/components/ui/chart";
import { chartConfig, ChartType } from "./chart-config";
import { TransactionChartTooltip } from "./transaction-chart-tooltip";
import { DateRangeFilter } from "./date-range-filter";
import { TransactionTotals } from "./transaction-totals";

interface TransactionData {
  date: string;
  deposits: number;
  withdrawals: number;
}

interface TransactionChartProps {
  data: TransactionData[];
  showValues: boolean;
}

export const TransactionChart = ({ data, showValues }: TransactionChartProps) => {
  const [selectedPeriod, setSelectedPeriod] = useState("30");
  const [chartType, setChartType] = useState<ChartType>('deposits');
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Filter data based on selected period or date range
  const filterDataByPeriod = (period: string) => {
    if (dateRange?.from) {
      // If date range is selected, filter by date range instead of period
      return data.filter(item => {
        const itemDate = new Date(item.date);
        const fromDate = dateRange.from;
        const toDate = dateRange.to || dateRange.from;
        return itemDate >= fromDate && itemDate <= toDate;
      });
    }
    const days = parseInt(period);
    return data.slice(-days);
  };

  const filteredData = filterDataByPeriod(selectedPeriod);

  return (
    <div className="transform-gpu">
      <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-white border-0 shadow-sm">
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Transações por período</h3>
              <div className="space-y-1">
                <h4 className="text-base font-medium text-gray-800">Gráfico</h4>
              </div>
            </div>
            
            <DateRangeFilter
              selectedPeriod={selectedPeriod}
              setSelectedPeriod={setSelectedPeriod}
              dateRange={dateRange}
              setDateRange={setDateRange}
              isCalendarOpen={isCalendarOpen}
              setIsCalendarOpen={setIsCalendarOpen}
            />
          </div>

          <TransactionTotals
            chartType={chartType}
            showValues={showValues}
            onCardClick={setChartType}
          />

          {/* Indicador de filtro ativo */}
          {chartType === 'both' && (
            <div className="flex items-center justify-center gap-4 py-2 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div>
                  <span>Entradas</span>
                </div>
                <span className="text-gray-400">+</span>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-emerald-600 rounded-sm"></div>
                  <span>Saídas</span>
                </div>
              </div>
              <span className="text-xs text-gray-500">Exibindo ambos os tipos</span>
            </div>
          )}

          {/* Gráfico */}
          <div className="h-[240px] w-full">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <BarChart
                data={showValues ? filteredData : filteredData.map(d => ({
                  date: d.date,
                  deposits: 0,
                  withdrawals: 0
                }))}
                margin={{
                  top: 10,
                  right: 15,
                  left: 15,
                  bottom: 10,
                }}
                barGap={4}
              >
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  stroke="rgba(148, 163, 184, 0.2)" 
                  vertical={false}
                />
                <XAxis 
                  dataKey="date" 
                  stroke="rgb(100, 116, 139)"
                  tick={{ fill: 'rgb(100, 116, 139)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  className="text-xs"
                />
                <YAxis hide />
                <Tooltip 
                  content={<TransactionChartTooltip />}
                  cursor={{ 
                    fill: 'rgba(148, 163, 184, 0.1)',
                    radius: 4
                  }}
                />
                {(chartType === 'both' || chartType === 'deposits') && (
                  <Bar 
                    dataKey="deposits" 
                    fill="var(--color-deposits)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={24}
                    name="Entradas"
                  />
                )}
                {(chartType === 'both' || chartType === 'withdrawals') && (
                  <Bar 
                    dataKey="withdrawals" 
                    fill="var(--color-withdrawals)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={24}
                    name="Saídas"
                  />
                )}
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      </Card>
    </div>
  );
};
