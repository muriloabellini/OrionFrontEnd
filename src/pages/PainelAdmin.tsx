import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Settings, BarChart3, DollarSign, Calculator, TrendingUp, TrendingDown, CreditCard, EyeIcon, EyeOffIcon } from "lucide-react";
import { FinancialCard } from "@/components/dashboard/financial-card";
import { DateRangeFilter } from "@/components/dashboard/date-range-filter";
import { PaymentMethodsChart } from "@/components/dashboard/payment-methods-chart";
import { RefundsChart } from "@/components/dashboard/refunds-chart";
import { InstallmentsChart } from "@/components/dashboard/installments-chart";
import { DailySalesChart } from "@/components/dashboard/daily-sales-chart";
import { AdminConversionChart } from "@/components/dashboard/admin-conversion-chart";
import { CostControlSection } from "@/components/dashboard/cost-control-section";
import { Button } from "@/components/ui/button";
import { DateRange } from "react-day-picker";

const PainelAdmin = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("ultimo-mes");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [showValues, setShowValues] = useState(true);

  const financialStats = [
    {
      title: "Faturamento Bruto",
      value: "R$ 428.847,89",
      icon: TrendingUp,
      iconColor: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Faturamento Líquido",
      value: "R$ 387.962,34",
      icon: DollarSign,
      iconColor: "text-teal-600",
      bgColor: "bg-teal-50",
    },
  ];

  const transactionStats = [
    {
      title: "Qtd Transações",
      value: "18.742",
      icon: Calculator,
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Ticket Médio",
      value: "R$ 152,03",
      icon: CreditCard,
      iconColor: "text-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      title: "Total de Usuários",
      value: "1.247",
      icon: Users,
      iconColor: "text-green-600",
      bgColor: "bg-green-50",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Painel Administrativo</h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-gray-600 font-medium">Atualizando em tempo real</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowValues(!showValues)}
            className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300"
          >
            {showValues ? (
              <EyeIcon className="h-5 w-5 text-gray-700" />
            ) : (
              <EyeOffIcon className="h-5 w-5 text-gray-500" />
            )}
          </Button>

          <DateRangeFilter
            selectedPeriod={selectedPeriod}
            setSelectedPeriod={setSelectedPeriod}
            dateRange={dateRange}
            setDateRange={setDateRange}
            isCalendarOpen={isCalendarOpen}
            setIsCalendarOpen={setIsCalendarOpen}
          />
        </div>
      </div>

      {/* Cards Financeiros - Primeira linha com 2 colunas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {financialStats.map((stat) => (
          <FinancialCard key={stat.title} {...stat} showValues={showValues} />
        ))}
      </div>

      {/* Cards de Estatísticas de Transações */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {transactionStats.map((stat) => (
          <FinancialCard key={stat.title} {...stat} showValues={showValues} showBorder={false} />
        ))}
      </div>

      {/* Acesso Rápido - Compacto */}
      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <div className="w-1 h-5 bg-green-500 rounded-full"></div>
            Acesso Rápido
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button className="p-2.5 text-center rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-green-300 transition-all duration-200 group">
              <div className="font-medium text-gray-900 group-hover:text-green-700 text-sm">Configurações do Sistema</div>
            </button>
            <button className="p-2.5 text-center rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-green-300 transition-all duration-200 group">
              <div className="font-medium text-gray-900 group-hover:text-green-700 text-sm">Controle de Taxas</div>
            </button>
            <button className="p-2.5 text-center rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-green-300 transition-all duration-200 group">
              <div className="font-medium text-gray-900 group-hover:text-green-700 text-sm">Logs do Sistema</div>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Seção de Análises */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráficos Principais */}
        <div className="lg:col-span-2 space-y-6">
          <DailySalesChart />
          <AdminConversionChart />
          
          {/* Métodos de Pagamento e Reembolsos movidos aqui */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PaymentMethodsChart />
            <RefundsChart />
          </div>
        </div>

        {/* Controle de Custos */}
        <div className="lg:col-span-1">
          <CostControlSection />
        </div>
      </div>

      {/* Análise Secundária - Apenas Parcelamentos */}
      <div className="grid grid-cols-1 gap-6">
        <InstallmentsChart />
      </div>
    </div>
  );
};

export default PainelAdmin;