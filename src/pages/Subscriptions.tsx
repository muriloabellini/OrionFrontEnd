
import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Users, RefreshCw, DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { FinancialCard } from "@/components/dashboard/financial-card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Subscriptions = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [period, setPeriod] = useState("30");

  const topRowStats = [
    {
      title: "Ativas",
      count: "0",
      value: "R$ 0,00",
      subtitle: "Comissão",
      icon: Users,
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Renovações",
      count: "0", 
      value: "R$ 0,00",
      subtitle: "Comissão",
      icon: RefreshCw,
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
  ];

  const bottomRowStats = [
    {
      title: "LTV",
      value: "R$ 0,00",
      icon: TrendingUp,
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "MRR",
      value: "R$ 0,00",
      icon: DollarSign,
      iconColor: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      title: "Churn Rate",
      value: "0%",
      icon: TrendingDown,
      iconColor: "text-red-600",
      bgColor: "bg-red-50",
    },
  ];

  const subscriptionData = [
    // Dados de exemplo - no momento vazio como na imagem
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">
            Assinaturas
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Período</span>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30">Últimos 30 dias</SelectItem>
              <SelectItem value="60">Últimos 60 dias</SelectItem>
              <SelectItem value="90">Últimos 90 dias</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Cards de Métricas */}
      <div className="space-y-6">
        {/* Primeira linha - Ativas e Renovações */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topRowStats.map((stat, index) => (
            <FinancialCard
              key={stat.title}
              title={`${stat.title}${stat.count ? ` (${stat.count})` : ''}`}
              value={stat.value}
              icon={stat.icon}
              iconColor={stat.iconColor}
              bgColor={stat.bgColor}
              showValues={true}
            />
          ))}
        </div>

        {/* Segunda linha - LTV, MRR, Churn Rate */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bottomRowStats.map((stat, index) => (
            <FinancialCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              iconColor={stat.iconColor}
              bgColor={stat.bgColor}
              showValues={true}
            />
          ))}
        </div>
      </div>

      {/* Filtros e Busca */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Pesquisar"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filtros
        </Button>
      </div>

      {/* Tabela de Assinaturas */}
      <Card className="p-0 hover:shadow-lg transition-shadow duration-300 bg-white border-0">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-200">
              <TableHead className="w-12">
                <input type="checkbox" className="rounded border-gray-300" />
              </TableHead>
              <TableHead className="text-gray-600 font-medium">Data</TableHead>
              <TableHead className="text-gray-600 font-medium">Plano</TableHead>
              <TableHead className="text-gray-600 font-medium">Produto</TableHead>
              <TableHead className="text-gray-600 font-medium">Membro</TableHead>
              <TableHead className="text-gray-600 font-medium">Comissão</TableHead>
              <TableHead className="text-gray-600 font-medium">Renova Em</TableHead>
              <TableHead className="text-gray-600 font-medium">Status</TableHead>
              <TableHead className="text-gray-600 font-medium">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subscriptionData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-12 text-gray-500">
                  Nenhum registro encontrado
                </TableCell>
              </TableRow>
            ) : (
              subscriptionData.map((subscription, index) => (
                <TableRow key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <TableCell>
                    <input type="checkbox" className="rounded border-gray-300" />
                  </TableCell>
                  <TableCell className="text-gray-900">{subscription.date}</TableCell>
                  <TableCell className="text-gray-900">{subscription.plan}</TableCell>
                  <TableCell className="text-gray-900">{subscription.product}</TableCell>
                  <TableCell className="text-gray-900">{subscription.member}</TableCell>
                  <TableCell className="text-gray-900">{subscription.commission}</TableCell>
                  <TableCell className="text-gray-900">{subscription.renewDate}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      subscription.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {subscription.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      Ver
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Paginação */}
        <div className="flex items-center justify-center py-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" disabled>
              ‹
            </Button>
            <Button variant="ghost" size="sm" className="bg-teal-600 text-white hover:bg-teal-700">
              1
            </Button>
            <Button variant="ghost" size="sm" disabled>
              ›
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Subscriptions;
