import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CircleDollarSign, Clock, CreditCard } from "lucide-react";
import { FinancialCard } from "@/components/dashboard/financial-card";
import { useToast } from "@/hooks/use-toast";

const Advances = () => {
  const [availableBalance, setAvailableBalance] = useState(15420.50);
  const [pendingBalance, setPendingBalance] = useState(8750.00);
  const [isRequestingAdvance, setIsRequestingAdvance] = useState(false);
  const { toast } = useToast();

  const handleRequestAdvance = async () => {
    setIsRequestingAdvance(true);
    
    // Simular processamento da antecipação
    setTimeout(() => {
      const advanceAmount = pendingBalance;
      setAvailableBalance(prev => prev + advanceAmount);
      setPendingBalance(0);
      setIsRequestingAdvance(false);
      
      toast({
        title: "Antecipação solicitada com sucesso!",
        description: `R$ ${advanceAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} foi antecipado e estará disponível em breve.`,
      });
    }, 2000);
  };

  const balanceStats = [
    {
      title: "Saldo Disponível (Antecipações)",
      value: `R$ ${availableBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      icon: CircleDollarSign,
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Saldo Pendente",
      value: `R$ ${pendingBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      icon: Clock,
      iconColor: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-gray-900">
          Antecipações de Cartão
        </h1>
        <p className="text-gray-600 font-medium">
          Gerencie suas antecipações de recebíveis de cartão de crédito
        </p>
      </div>

      {/* Cards de Saldo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {balanceStats.map((stat) => (
          <FinancialCard key={stat.title} {...stat} showValues={true} />
        ))}
      </div>

      {/* Card de Antecipação */}
      <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-white border-0">
        <div className="space-y-6">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                Solicitar Antecipação
              </h3>
              <p className="text-sm text-gray-600">
                Antecipe seus recebíveis de cartão de crédito e tenha acesso imediato ao dinheiro
              </p>
            </div>
          </div>

          {pendingBalance > 0 ? (
            <div className="space-y-4">
              <div className="flex gap-4">
                <Button
                  onClick={handleRequestAdvance}
                  disabled={isRequestingAdvance}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 font-medium"
                >
                  {isRequestingAdvance ? "Processando..." : "Solicitar Antecipação"}
                </Button>
              </div>

              <div className="text-xs text-gray-500 space-y-1">
                <p>• A antecipação será processada em até 2 horas úteis</p>
                <p>• Taxa de antecipação: 2,99% ao mês</p>
                <p>• O valor será creditado automaticamente no seu saldo disponível</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-gray-400" />
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">
                Nenhum valor pendente
              </h4>
              <p className="text-gray-600">
                Não há recebíveis disponíveis para antecipação no momento
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Histórico de Antecipações */}
      <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-white border-0">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Histórico de Antecipações
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">Antecipação processada</p>
                  <p className="text-sm text-gray-600">Há 2 dias</p>
                </div>
              </div>
              <p className="font-bold text-green-600">+ R$ 5.420,30</p>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">Antecipação processada</p>
                  <p className="text-sm text-gray-600">Há 1 semana</p>
                </div>
              </div>
              <p className="font-bold text-green-600">+ R$ 12.750,00</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Advances;
