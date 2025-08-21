import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  CreditCard, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Eye,
  EyeOff,
  Send,
  Receipt,
  Clock,
  Plus,
  ArrowUpRight,
  ArrowDownLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const PainelUsuario = () => {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);

  const accountData = {
    balance: "R$ 15.847,32",
    savings: "R$ 8.920,15",
    investments: "R$ 25.340,78"
  };

  const recentTransactions = [
    {
      id: 1,
      type: "Transferência recebida",
      description: "João Silva",
      amount: "+ R$ 1.200,00",
      date: "Hoje, 14:30",
      icon: ArrowDownLeft,
      color: "text-green-600"
    },
    {
      id: 2,
      type: "Pagamento PIX",
      description: "Supermercado ABC",
      amount: "- R$ 89,50",
      date: "Hoje, 12:15",
      icon: ArrowUpRight,
      color: "text-red-600"
    },
    {
      id: 3,
      type: "Transferência enviada",
      description: "Maria Santos",
      amount: "- R$ 500,00",
      date: "Ontem, 16:45",
      icon: ArrowUpRight,
      color: "text-red-600"
    },
    {
      id: 4,
      type: "Rendimento",
      description: "Poupança",
      amount: "+ R$ 12,48",
      date: "Ontem, 00:00",
      icon: TrendingUp,
      color: "text-green-600"
    }
  ];

  const quickActions = [
    { title: "Transferir", icon: Send, color: "bg-blue-50 text-blue-600" },
    { title: "Pagar", icon: Receipt, color: "bg-green-50 text-green-600" },
    { title: "PIX", icon: DollarSign, color: "bg-purple-50 text-purple-600" },
    { title: "Extrato", icon: Clock, color: "bg-orange-50 text-orange-600" }
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  const maskValue = (value: string) => {
    if (!showBalance) return "••••••";
    return value;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Olá, Cliente!</h1>
            <p className="text-gray-600">Bem-vindo ao seu Orion Bank</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="hover:bg-gray-50"
          >
            Sair
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Saldo Principal */}
        <Card className="border-0 shadow-lg bg-gradient-to-r from-primary to-indigo-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white/80 text-sm">Saldo em conta</p>
                <p className="text-3xl font-bold">{maskValue(accountData.balance)}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowBalance(!showBalance)}
                className="text-white hover:bg-white/10"
              >
                {showBalance ? (
                  <Eye className="h-5 w-5" />
                ) : (
                  <EyeOff className="h-5 w-5" />
                )}
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-white/80">Poupança</p>
                <p className="font-semibold">{maskValue(accountData.savings)}</p>
              </div>
              <div>
                <p className="text-white/80">Investimentos</p>
                <p className="font-semibold">{maskValue(accountData.investments)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ações Rápidas */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Realize suas operações com um clique</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action) => (
                <Button
                  key={action.title}
                  variant="outline"
                  className="h-20 flex-col gap-2 border-gray-200 hover:bg-gray-50"
                >
                  <div className={`p-2 rounded-lg ${action.color}`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium">{action.title}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Transações Recentes */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Transações Recentes</CardTitle>
              <CardDescription>Suas últimas movimentações</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              Ver todas
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      <transaction.icon className={`h-4 w-4 ${transaction.color}`} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.type}</p>
                      <p className="text-sm text-gray-600">{transaction.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${transaction.color}`}>
                      {showBalance ? transaction.amount : "••••••"}
                    </p>
                    <p className="text-sm text-gray-500">{transaction.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-green-50 rounded-lg inline-block mb-3">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-sm text-gray-600 mb-1">Receitas do mês</p>
              <p className="text-2xl font-bold text-gray-900">
                {maskValue("R$ 8.450,00")}
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-red-50 rounded-lg inline-block mb-3">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
              <p className="text-sm text-gray-600 mb-1">Gastos do mês</p>
              <p className="text-2xl font-bold text-gray-900">
                {maskValue("R$ 3.280,00")}
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="p-3 bg-blue-50 rounded-lg inline-block mb-3">
                <CreditCard className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600 mb-1">Limite disponível</p>
              <p className="text-2xl font-bold text-gray-900">
                {maskValue("R$ 12.000,00")}
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default PainelUsuario;