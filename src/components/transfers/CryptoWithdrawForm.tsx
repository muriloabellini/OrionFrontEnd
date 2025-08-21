
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeftRight } from "lucide-react";
import { useState } from "react";

interface CryptoWithdrawFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedCrypto: {
    name: string;
    symbol: string;
    color: string;
  } | null;
}

const networkOptions = [
  { name: "trx", fee: "1.80000000 USDT" },
  { name: "matic", fee: "0.90000000 USDT" },
  { name: "ton", fee: "1.00000000 USDT" },
  { name: "eth", fee: "0.20000000 USDT" },
];

export function CryptoWithdrawForm({ open, onOpenChange, selectedCrypto }: CryptoWithdrawFormProps) {
  const [brlAmount, setBrlAmount] = useState("");
  const [selectedNetwork, setSelectedNetwork] = useState("trx");
  const [walletAddress, setWalletAddress] = useState("");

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
    setBrlAmount(formattedValue);
  };

  const handleSolicitar = () => {
    console.log("Solicitação de saque cripto:", {
      crypto: selectedCrypto,
      brlAmount,
      selectedNetwork,
      walletAddress
    });
    onOpenChange(false);
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  if (!selectedCrypto) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white text-gray-900 border-gray-200">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Solicitar Saque Cripto
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 pt-4">
          {/* Balance Display - Compact */}
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
            <span className="text-sm text-gray-600">Saldo disponível</span>
            <span className="text-lg font-semibold text-green-600">R$ 965,41</span>
          </div>

          {/* Cotação */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Cotação {selectedCrypto.symbol}/BRL:</span>
            <span className="text-sm font-semibold text-gray-900">R$ 5,67</span>
          </div>

          {/* Network Selection */}
          <div className="space-y-2">
            <Label htmlFor="network" className="text-sm text-gray-700">Rede</Label>
            <Select defaultValue={selectedNetwork} onValueChange={setSelectedNetwork}>
              <SelectTrigger id="network" className="w-full">
                <SelectValue placeholder="Selecione a rede" />
              </SelectTrigger>
              <SelectContent>
                {networkOptions.map((network) => (
                  <SelectItem key={network.name} value={network.name}>
                    {network.name.toUpperCase()} - Taxa: {network.fee}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="wallet" className="text-sm text-gray-700">
                Carteira {selectedCrypto.symbol}
              </Label>
              <Input
                id="wallet"
                placeholder="Digite o endereço da carteira"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                className="bg-white border-gray-300 text-gray-900"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount" className="text-sm text-gray-700">Valor</Label>
              <Input
                id="amount"
                placeholder="R$ 0,00"
                value={brlAmount}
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
                Será debitado do seu saldo uma taxa de <strong>3%</strong> por transferência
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
              onClick={handleSolicitar}
            >
              Solicitar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
