import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Clock, Sun, Moon, Edit3 } from "lucide-react";
import { EditLimitsDialog } from "./EditLimitsDialog";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export const LimitsSection = () => {
  const [showEditDialog, setShowEditDialog] = useState(false);
  const { toast } = useToast();
  const [limits, setLimits] = useState({
    daily: {
      current: 25000,
      limit: 50000,
      currency: "R$"
    },
    nightly: {
      current: 8000,
      limit: 20000,
      currency: "R$"
    }
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const handleSaveLimits = (newLimits: { dailyLimit: number; nightlyLimit: number }) => {
    const oldDailyLimit = limits.daily.limit;
    const oldNightlyLimit = limits.nightly.limit;
    
    setLimits(prev => ({
      daily: {
        ...prev.daily,
        limit: newLimits.dailyLimit
      },
      nightly: {
        ...prev.nightly,
        limit: newLimits.nightlyLimit
      }
    }));

    // Toast adicional no componente pai para confirmar a alteração
    const dailyChange = newLimits.dailyLimit > oldDailyLimit ? "aumentado" : "reduzido";
    const nightlyChange = newLimits.nightlyLimit > oldNightlyLimit ? "aumentado" : "reduzido";
    
    setTimeout(() => {
      toast({
        title: "Alterações aplicadas",
        description: `Novos limites entram em vigor em até 24h.`,
      });
    }, 500);
  };

  return (
    <div className="space-y-6">
      <Card className="border-0 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Limites de Transferência</h2>
          <Button 
            variant="outline" 
            className="border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
            onClick={() => setShowEditDialog(true)}
          >
            <Edit3 className="h-4 w-4 mr-2" />
            Editar Limites
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Limite Diurno */}
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-xl border border-orange-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Sun className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Limite Diurno</h3>
                <p className="text-sm text-gray-600">06:00 às 22:00</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-gray-900">
                  {formatCurrency(limits.daily.limit)}
                </span>
                <span className="text-sm text-gray-600">Limite</span>
              </div>
              
              <Progress 
                value={(limits.daily.current / limits.daily.limit) * 100} 
                className="h-3"
              />
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">
                  Usado: {formatCurrency(limits.daily.current)}
                </span>
                <span className="text-gray-600">
                  Disponível: {formatCurrency(limits.daily.limit - limits.daily.current)}
                </span>
              </div>
            </div>
          </div>

          {/* Limite Noturno */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border border-emerald-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Moon className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Limite Noturno</h3>
                <p className="text-sm text-gray-600">22:00 às 06:00</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-gray-900">
                  {formatCurrency(limits.nightly.limit)}
                </span>
                <span className="text-sm text-gray-600">Limite</span>
              </div>
              
              <Progress 
                value={(limits.nightly.current / limits.nightly.limit) * 100} 
                className="h-3"
              />
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">
                  Usado: {formatCurrency(limits.nightly.current)}
                </span>
                <span className="text-gray-600">
                  Disponível: {formatCurrency(limits.nightly.limit - limits.nightly.current)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="border-0 p-6 hover:shadow-lg transition-all duration-300">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Informações Importantes</h2>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-start gap-2">
            <Clock className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
            <p>Os limites são reiniciados diariamente às 00:00</p>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
            <p>Alterações nos limites podem levar até 24h para entrar em vigor</p>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
            <p>Em caso de urgência, entre em contato com nosso suporte</p>
          </div>
        </div>
      </Card>

      <EditLimitsDialog
        isOpen={showEditDialog}
        onClose={() => setShowEditDialog(false)}
        onSave={handleSaveLimits}
        currentLimits={{
          dailyLimit: limits.daily.limit,
          nightlyLimit: limits.nightly.limit
        }}
      />
    </div>
  );
};