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

interface PaymentRulesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: Company;
}

export function PaymentRulesDialog({ 
  open, 
  onOpenChange, 
  company 
}: PaymentRulesDialogProps) {
  const { toast } = useToast();
  const [values, setValues] = useState({
    pix: "",
    boleto: "",
    cartao: ""
  });

  const formatCurrency = (value: string) => {
    // Remove tudo que não é número
    const numericValue = value.replace(/\D/g, '');
    
    // Se não há valor, retorna vazio
    if (!numericValue) return '';
    
    // Converte para formato com vírgulas
    const formattedValue = (parseInt(numericValue) / 100).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    
    return formattedValue;
  };

  const handleValueChange = (type: keyof typeof values, value: string) => {
    const formatted = formatCurrency(value);
    setValues(prev => ({
      ...prev,
      [type]: formatted
    }));
  };

  const handleConfirm = () => {
    // Verificar se todos os campos estão preenchidos
    if (!values.pix || !values.boleto || !values.cartao) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os valores máximos.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Regras atualizadas!",
      description: `Regras de pagamento configuradas para ${company.razaoSocial}`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-white border-gray-200">
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Regras de pagamento
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <h3 className="text-base font-medium text-gray-900 mb-4">
              Valores máximos por transação
            </h3>
            
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg mb-6">
              <p className="text-sm text-blue-700">
                Caso uma empresa tente criar uma transação com um valor superior ao definido, será retornado um erro.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm text-gray-700 mb-2 block">
                  Valor máximo por <span className="text-blue-600 font-medium">Pix</span>
                  <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                    R$
                  </span>
                  <Input
                    type="text"
                    value={values.pix}
                    onChange={(e) => handleValueChange('pix', e.target.value)}
                    className="pl-10 bg-gray-50 border-gray-300"
                    placeholder="0,00"
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm text-gray-700 mb-2 block">
                  Valor máximo por <span className="font-medium">boleto</span>
                  <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                    R$
                  </span>
                  <Input
                    type="text"
                    value={values.boleto}
                    onChange={(e) => handleValueChange('boleto', e.target.value)}
                    className="pl-10 bg-gray-50 border-gray-300"
                    placeholder="0,00"
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm text-gray-700 mb-2 block">
                  Valor máximo por <span className="font-medium">cartão de crédito</span>
                  <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                    R$
                  </span>
                  <Input
                    type="text"
                    value={values.cartao}
                    onChange={(e) => handleValueChange('cartao', e.target.value)}
                    className="pl-10 bg-gray-50 border-gray-300"
                    placeholder="0,00"
                  />
                </div>
              </div>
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