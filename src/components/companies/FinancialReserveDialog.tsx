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
import { useToast } from "@/hooks/use-toast";

interface Company {
  id: string;
  razaoSocial: string;
  cnpj: string;
}

interface FinancialReserveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: Company;
}

export function FinancialReserveDialog({ 
  open, 
  onOpenChange, 
  company 
}: FinancialReserveDialogProps) {
  const { toast } = useToast();
  const [reserves, setReserves] = useState({
    pix: { percentage: "0.00", days: "365" },
    cartao: { percentage: "28.00", days: "365" },
    boleto: { percentage: "5.00", days: "365" }
  });

  const handlePercentageChange = (type: keyof typeof reserves, value: string) => {
    const numericValue = value.replace(/[^0-9.,]/g, '').replace(',', '.');
    const parts = numericValue.split('.');
    if (parts.length > 2) return;
    if (parts[1] && parts[1].length > 2) {
      parts[1] = parts[1].substring(0, 2);
    }
    const formattedValue = parts.join('.');
    const numValue = parseFloat(formattedValue);
    if (numValue > 100) return;

    setReserves(prev => ({
      ...prev,
      [type]: { ...prev[type], percentage: formattedValue }
    }));
  };

  const handleDaysChange = (type: keyof typeof reserves, value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (parseInt(numericValue) > 9999) return;

    setReserves(prev => ({
      ...prev,
      [type]: { ...prev[type], days: numericValue }
    }));
  };

  const handleConfirm = () => {
    toast({
      title: "Reservas atualizadas!",
      description: `Configurações salvas para ${company.razaoSocial}`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg bg-white border-gray-200">
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Reserva Financeira
          </DialogTitle>
          <p className="text-sm text-gray-600">
            Determine quanto será mantido de reserva financeira em cada método e por quanto tempo.
          </p>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* PIX */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-gray-700 mb-2 block">PIX (Porcentagem)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">%</span>
                <Input
                  type="text"
                  value={reserves.pix.percentage}
                  onChange={(e) => handlePercentageChange('pix', e.target.value)}
                  className="pl-8 bg-white border-gray-300"
                  placeholder="0.00"
                />
              </div>
            </div>
            <div>
              <Label className="text-sm text-gray-700 mb-2 block">PIX (Liberação em dias)</Label>
              <Input
                type="text"
                value={reserves.pix.days}
                onChange={(e) => handleDaysChange('pix', e.target.value)}
                className="bg-white border-gray-300"
                placeholder="365"
              />
            </div>
          </div>

          {/* Cartão */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-gray-700 mb-2 block">Cartão (Porcentagem)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">%</span>
                <Input
                  type="text"
                  value={reserves.cartao.percentage}
                  onChange={(e) => handlePercentageChange('cartao', e.target.value)}
                  className="pl-8 bg-white border-gray-300"
                  placeholder="28.00"
                />
              </div>
            </div>
            <div>
              <Label className="text-sm text-gray-700 mb-2 block">Cartão (Liberação em dias)</Label>
              <Input
                type="text"
                value={reserves.cartao.days}
                onChange={(e) => handleDaysChange('cartao', e.target.value)}
                className="bg-white border-gray-300"
                placeholder="365"
              />
            </div>
          </div>

          {/* Boleto */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-gray-700 mb-2 block">Boleto (Porcentagem)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">%</span>
                <Input
                  type="text"
                  value={reserves.boleto.percentage}
                  onChange={(e) => handlePercentageChange('boleto', e.target.value)}
                  className="pl-8 bg-white border-gray-300"
                  placeholder="5.00"
                />
              </div>
            </div>
            <div>
              <Label className="text-sm text-gray-700 mb-2 block">Boleto (Liberação em dias)</Label>
              <Input
                type="text"
                value={reserves.boleto.days}
                onChange={(e) => handleDaysChange('boleto', e.target.value)}
                className="bg-white border-gray-300"
                placeholder="365"
              />
            </div>
          </div>

          <Button 
            onClick={handleConfirm}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white mt-6"
          >
            Confirmar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}