
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Bitcoin } from "lucide-react";
import { CryptoWithdrawForm } from "./CryptoWithdrawForm";
import { useState } from "react";

interface CryptoTransferDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const cryptoOptions = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
    hoverBgColor: "hover:bg-orange-200",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    hoverBgColor: "hover:bg-blue-200",
  },
  {
    name: "Tether",
    symbol: "USDT",
    color: "text-green-600",
    bgColor: "bg-green-100",
    hoverBgColor: "hover:bg-green-200",
  },
];

export function CryptoTransferDialog({ open, onOpenChange }: CryptoTransferDialogProps) {
  const [selectedCrypto, setSelectedCrypto] = useState<typeof cryptoOptions[0] | null>(null);
  const [isWithdrawFormOpen, setIsWithdrawFormOpen] = useState(false);

  const handleCryptoSelect = (crypto: typeof cryptoOptions[0]) => {
    console.log(`Selected crypto: ${crypto.symbol}`);
    setSelectedCrypto(crypto);
    onOpenChange(false);
    setIsWithdrawFormOpen(true);
  };

  const handleWithdrawFormClose = (open: boolean) => {
    setIsWithdrawFormOpen(open);
    if (!open) {
      setSelectedCrypto(null);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900 text-center">
              Transferência por Cripto
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <p className="text-gray-600 text-center">
              Escolha a criptomoeda para sua transferência
            </p>
            
            <div className="grid gap-3">
              {cryptoOptions.map((crypto) => (
                <Card
                  key={crypto.symbol}
                  className={`p-4 cursor-pointer border border-gray-200 hover:shadow-md transition-all duration-300 group ${crypto.hoverBgColor}`}
                  onClick={() => handleCryptoSelect(crypto)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${crypto.bgColor} group-hover:scale-105 transition-transform`}>
                      <Bitcoin className={`w-6 h-6 ${crypto.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{crypto.name}</h3>
                      <p className="text-sm text-gray-600">{crypto.symbol}</p>
                    </div>
                    <div className="text-gray-400 group-hover:text-gray-600 transition-colors">
                      →
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <CryptoWithdrawForm
        open={isWithdrawFormOpen}
        onOpenChange={handleWithdrawFormClose}
        selectedCrypto={selectedCrypto}
      />
    </>
  );
}
