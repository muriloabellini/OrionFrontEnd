import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogOverlay } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PixTransfer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [keyType, setKeyType] = useState("CNPJ");
  const [keyValue, setKeyValue] = useState("");
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setIsOpen(true);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    navigate('/transfers');
  };

  const formatCurrency = (value: string) => {
    // Remove all non-numeric characters
    const numericValue = value.replace(/\D/g, '');
    
    // Convert to number and divide by 100 to handle cents
    const numberValue = parseFloat(numericValue) / 100;
    
    // Format as Brazilian Real
    if (isNaN(numberValue) || numberValue === 0) {
      return '';
    }
    
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
    }).format(numberValue);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const formattedValue = formatCurrency(inputValue);
    setAmount(formattedValue);
  };

  const handleTransfer = () => {
    // Transfer logic would go here
    console.log("Transfer:", { keyType, keyValue, amount });
    handleClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogOverlay />
      <DialogContent className="sm:max-w-md bg-white text-gray-900 border-gray-200">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Transferência por Pix
          </DialogTitle>
          <p className="text-sm text-gray-600 mt-1">
            Envie recursos da sua conta
          </p>
        </DialogHeader>
        
        <div className="space-y-4 pt-4">
          {/* Balance Display - Compact */}
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
            <span className="text-sm text-gray-600">Saldo disponível</span>
            <span className="text-lg font-semibold text-green-600">R$ 965,41</span>
          </div>

          {/* Key Type Selection - Updated to dropdown */}
          <div className="space-y-2">
            <Label htmlFor="key-type" className="text-sm text-gray-700">Chave</Label>
            <Select defaultValue={keyType} onValueChange={setKeyType}>
              <SelectTrigger id="key-type" className="w-full">
                <SelectValue placeholder="Selecione o tipo da chave Pix" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CPF">CPF</SelectItem>
                <SelectItem value="CNPJ">CNPJ</SelectItem>
                <SelectItem value="EMAIL">E-mail</SelectItem>
                <SelectItem value="ALEATORIA">Aleatória</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="key-value" className="text-sm text-gray-700">
                {keyType === "CPF" ? "Chave CPF" :
                 keyType === "CNPJ" ? "Chave CNPJ" :
                 keyType === "EMAIL" ? "Chave E-mail" : "Chave Aleatória"}
              </Label>
              <Input
                id="key-value"
                placeholder={
                  keyType === "CPF" ? "000.000.000-00" :
                  keyType === "CNPJ" ? "00.000.000/0000-00" :
                  keyType === "EMAIL" ? "exemplo@email.com" : "00000000-0000-0000-0000-000000000000"
                }
                value={keyValue}
                onChange={(e) => setKeyValue(e.target.value)}
                className="bg-white border-gray-300 text-gray-900"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount" className="text-sm text-gray-700">Valor</Label>
              <Input
                id="amount"
                placeholder="R$ 0,00"
                value={amount}
                onChange={handleAmountChange}
                className="bg-white border-gray-300 text-gray-900"
              />
              <p className="text-xs text-gray-500">
                Digite apenas números. Exemplo: 1000 = R$ 10,00
              </p>
            </div>
          </div>

          {/* Fee Information */}
          <Card className="p-3 bg-yellow-50 border-yellow-200">
            <div className="flex items-center gap-2">
              <div className="text-xs text-gray-700">
                Será debitado do seu saldo uma taxa de <strong>R$ 0,80</strong> por transferência
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={handleClose}
            >
              Cancelar
            </Button>
            <Button 
              className="flex-1 bg-green-500 hover:bg-green-600 text-white"
              onClick={handleTransfer}
            >
              Transferir
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PixTransfer;
