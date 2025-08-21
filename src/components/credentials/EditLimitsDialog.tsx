import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Edit3 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EditLimitsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (limits: { dailyLimit: number; nightlyLimit: number }) => void;
  currentLimits: {
    dailyLimit: number;
    nightlyLimit: number;
  };
}

export const EditLimitsDialog = ({ isOpen, onClose, onSave, currentLimits }: EditLimitsDialogProps) => {
  const [dailyLimit, setDailyLimit] = useState(currentLimits.dailyLimit);
  const [nightlyLimit, setNightlyLimit] = useState(currentLimits.nightlyLimit);
  const { toast } = useToast();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dailyLimit > 0 && nightlyLimit > 0) {
      onSave({ dailyLimit, nightlyLimit });
      
      toast({
        title: "Limites salvos!",
        description: `Diurno: ${formatCurrency(dailyLimit)} • Noturno: ${formatCurrency(nightlyLimit)}`,
      });
      
      onClose();
    } else {
      toast({
        title: "Erro ao atualizar limites",
        description: "Os valores devem ser maiores que zero.",
        variant: "destructive",
      });
    }
  };

  const handleClose = () => {
    // Reset aos valores originais ao fechar
    setDailyLimit(currentLimits.dailyLimit);
    setNightlyLimit(currentLimits.nightlyLimit);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="border border-gray-200 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-gray-900 flex items-center gap-2">
            <Edit3 className="h-5 w-5" />
            Editar Limites de Transferência
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label className="text-gray-700">Limite Diurno (06:00 às 22:00)</Label>
              <div className="mt-2">
                <Input 
                  type="number"
                  value={dailyLimit}
                  onChange={(e) => setDailyLimit(Number(e.target.value))}
                  placeholder="50000" 
                  className="border-gray-200 text-gray-900"
                  min="0"
                  step="100"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Valor atual: {formatCurrency(currentLimits.dailyLimit)}
                </p>
              </div>
            </div>
            
            <div>
              <Label className="text-gray-700">Limite Noturno (22:00 às 06:00)</Label>
              <div className="mt-2">
                <Input 
                  type="number"
                  value={nightlyLimit}
                  onChange={(e) => setNightlyLimit(Number(e.target.value))}
                  placeholder="20000" 
                  className="border-gray-200 text-gray-900"
                  min="0"
                  step="100"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Valor atual: {formatCurrency(currentLimits.nightlyLimit)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
            <h4 className="font-medium text-gray-900 mb-2">Prévia dos Novos Limites</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Limite Diurno:</span>
                <span className="font-medium text-gray-900">{formatCurrency(dailyLimit)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Limite Noturno:</span>
                <span className="font-medium text-gray-900">{formatCurrency(nightlyLimit)}</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-xs text-gray-600">
              ⚠️ As alterações nos limites podem levar até 24h para entrar em vigor.
            </p>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="border-gray-200 text-gray-700 hover:bg-gray-50"
              onClick={handleClose}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              Salvar Limites
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};