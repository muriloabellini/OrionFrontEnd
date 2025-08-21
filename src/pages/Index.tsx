import React, { useState } from "react";
import { CreditCard, CheckCircle, CircleDollarSign, Receipt, EyeIcon, EyeOffIcon, Shield, TrendingUp, TrendingDown, Clock, Plus, Minus, DollarSign, Calculator, BarChart3 } from "lucide-react";
import { RevenueCard } from "@/components/dashboard/revenue-card";
import { FinancialCard } from "@/components/dashboard/financial-card";
import { TransactionChart } from "@/components/dashboard/transaction-chart";
import { TransactionList } from "@/components/dashboard/transaction-list";
import { UnifiedConversionCard } from "@/components/dashboard/unified-conversion-card";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [showValues, setShowValues] = useState(true);

  const financialStats = [
    {
      title: "Saldo disponível",
      value: "R$ 26.838,78",
      icon: DollarSign,
      iconColor: "text-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      title: "Saídas",
      value: "R$ 222.600,17",
      icon: Minus,
      iconColor: "text-red-500",
      bgColor: "bg-red-50",
    },
  ];

  const transactionStats = [
    {
      title: "Total Transações",
      value: "R$ 43.883,02",
      icon: BarChart3,
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Qtd Transações",
      value: "1713",
      icon: Calculator,
      iconColor: "text-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      title: "Ticket Médio",
      value: "R$ 25,61",
      icon: CreditCard,
      iconColor: "text-green-600",
      bgColor: "bg-green-50",
    },
  ];

  const transactionData = [
    { date: '25 de abr.', deposits: 85000, withdrawals: 75000 },
    { date: '29 de abr.', deposits: 95000, withdrawals: 85000 },
    { date: '3 de mai.', deposits: 110000, withdrawals: 95000 },
    { date: '7 de mai.', deposits: 125000, withdrawals: 105000 },
    { date: '11 de mai.', deposits: 135000, withdrawals: 115000 },
    { date: '15 de mai.', deposits: 145000, withdrawals: 125000 },
    { date: '19 de mai.', deposits: 155000, withdrawals: 135000 },
    { date: '23 de mai.', deposits: 165000, withdrawals: 145000 },
  ];

  const transactions = [
    {
      id: 1,
      type: "Saque efetuado",
      amount: "-R$ 6,90",
      company: "LR ECOM DIGITAL LTDA",
      status: "completed" as const,
      icon: TrendingDown,
    },
    {
      id: 2,
      type: "Saque efetuado",
      amount: "-R$ 634,00",
      company: "LR ECOM DIGITAL LTDA",
      status: "completed" as const,
      icon: TrendingDown,
    },
    {
      id: 3,
      type: "Aguardando pagamento",
      amount: "R$ 3.040,92",
      company: "Pagamento pendente",
      status: "pending" as const,
      icon: Clock,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">
            Dashboard
          </h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-gray-600 font-medium">Atualizando em tempo real</p>
          </div>
        </div>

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

      {/* Seção de Transações */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico de Transações */}
        <div className="lg:col-span-2">
          <TransactionChart data={transactionData} showValues={showValues} />
        </div>

        {/* Lista de Transações e Cards de Conversão */}
        <div className="lg:col-span-1 space-y-6">
          <TransactionList transactions={transactions} showValues={showValues} />
          <UnifiedConversionCard
            showValues={showValues}
            pixData={{
              title: "Conversão PIX",
              percentage: 85,
              color: "#10b981",
              salesCount: 1247
            }}
            cardData={{
              title: "Conversão Cartão", 
              percentage: 72,
              color: "#3b82f6",
              salesCount: 923
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Index;
