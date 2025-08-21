import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

interface Company {
  id: string;
  razaoSocial: string;
  cnpj: string;
}

interface WebhookDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: Company;
}

export function WebhookDialog({ 
  open, 
  onOpenChange, 
  company 
}: WebhookDialogProps) {
  const { toast } = useToast();
  const [isEnabled, setIsEnabled] = useState(false);
  const [salesToDisable, setSalesToDisable] = useState("1");
  const [salesInterval, setSalesInterval] = useState("3");

  const handleSalesToDisableChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (parseInt(numericValue) > 99999) return;
    setSalesToDisable(numericValue);
  };

  const handleSalesIntervalChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (parseInt(numericValue) > 99999) return;
    setSalesInterval(numericValue);
  };

  const handleConfirm = () => {
    if (isEnabled && (!salesToDisable || !salesInterval || parseInt(salesToDisable) < 1 || parseInt(salesInterval) < 1)) {
      toast({
        title: "Erro de validação",
        description: "Por favor, insira números válidos (mínimo 1 para ambos os campos).",
        variant: "destructive",
      });
      return;
    }

    const message = isEnabled 
      ? `Webhook será configurado para desativar ${salesToDisable} venda(s) a cada ${salesInterval} vendas pagas`
      : "Desativação automática de webhook foi desabilitada";

    toast({
      title: "Configuração salva!",
      description: `${message} para ${company.razaoSocial}`,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-white border-gray-200">
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Configuração de Webhooks
          </DialogTitle>
          <div className="text-sm text-gray-600">
            Configure a desativação automática do webhook para{" "}
            <span className="font-medium text-gray-900">{company.razaoSocial}</span>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <p className="text-sm text-blue-700">
              <strong>ℹ️ Como funciona:</strong><br />
              Quando ativado, o webhook do seller será automaticamente desativado conforme a configuração de vendas. Por exemplo: desativar 1 venda a cada 3 vendas pagas.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="space-y-1">
                <Label className="text-sm font-medium text-gray-900">
                  Desativação automática
                </Label>
                <p className="text-xs text-gray-500">
                  Ativar configuração personalizada de desativação de webhook
                </p>
              </div>
              <Switch
                checked={isEnabled}
                onCheckedChange={setIsEnabled}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {isEnabled && (
              <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <Label className="text-sm font-medium text-gray-700">
                  Configuração de desativação
                </Label>
                
                <div className="flex items-center gap-2 text-sm">
                  <Input
                    type="text"
                    value={salesToDisable}
                    onChange={(e) => handleSalesToDisableChange(e.target.value)}
                    className="w-16 bg-white border-gray-300 text-center"
                    placeholder="1"
                  />
                  <span className="text-gray-700">venda(s) a cada</span>
                  <Input
                    type="text"
                    value={salesInterval}
                    onChange={(e) => handleSalesIntervalChange(e.target.value)}
                    className="w-16 bg-white border-gray-300 text-center"
                    placeholder="3"
                  />
                  <span className="text-gray-700">vendas pagas</span>
                </div>
                
                <p className="text-xs text-gray-500">
                  Exemplo: "1 venda a cada 3 vendas pagas" significa que a cada 3 vendas processadas, 1 venda terá o webhook desativado.
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleConfirm}
              className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
            >
              Confirmar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}