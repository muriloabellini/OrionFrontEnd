import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronDown, Check, Banknote, Coins, User, Building, Phone, Mail, Key, Copy } from "lucide-react";
import { useState } from "react";
import TwoFactorAuthDialog from "@/components/TwoFactorAuthDialog";
import { useToast } from "@/hooks/use-toast";

const Transfers = () => {
  const [currency, setCurrency] = useState("BRL");
  const [amount, setAmount] = useState("");
  const [transferMethod, setTransferMethod] = useState("");
  const [keyType, setKeyType] = useState("");
  const [pixKey, setPixKey] = useState("");
  const [address, setAddress] = useState("");
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const { toast } = useToast();

  const currencies = [
    {
      code: "BRL",
      name: "Brazilian Reals",
      flag: "🇧🇷",
      balance: "R$ 0,00",
      bgColor: "bg-emerald-600",
      textColor: "text-emerald-700"
    },
    {
      code: "USDT",
      name: "TetherUS", 
      flag: "₮",
      balance: "$ 0.00000000",
      bgColor: "bg-emerald-700",
      textColor: "text-emerald-700"
    },
    {
      code: "BTC",
      name: "Bitcoin",
      flag: "₿", 
      balance: "$ 0.00000000",
      bgColor: "bg-orange-500",
      textColor: "text-orange-600"
    },
    {
      code: "ETH",
      name: "Ethereum",
      flag: "Ξ",
      balance: "$ 0.00000000", 
      bgColor: "bg-blue-500",
      textColor: "text-blue-600"
    }
  ];

  const savedKeys = [
    {
      type: "header",
      title: "Minhas chaves",
      description: "As chaves são usadas para receber pagamentos",
      icon: Key,
    },
    {
      type: "key",
      title: "Chave aleatória",
      key: "75579381-c55d-4fb0-8c93-a7c8c535160e",
      icon: Key,
      clickable: true
    }
  ];

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key).then(() => {
      toast({
        title: "Chave copiada!",
        description: "A chave PIX foi copiada para a área de transferência.",
      });
    }).catch(() => {
      toast({
        title: "Erro ao copiar",
        description: "Não foi possível copiar a chave PIX.",
        variant: "destructive",
      });
    });
  };

  const selectedCurrency = currencies.find(c => c.code === currency) || currencies[0];

  const formatCurrency = (value: string) => {
    const numericValue = value.replace(/\D/g, '');
    const numberValue = parseFloat(numericValue) / 100;
    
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

  const isFormValid = () => {
    if (!amount || !transferMethod) return false;
    
    if (currency === "BRL" && transferMethod === "pix") {
      return keyType && pixKey;
    }
    
    if (currency !== "BRL") {
      return address;
    }
    
    return true;
  };

  const handleContinue = () => {
    if (isFormValid()) {
      setShowAuthDialog(true);
    }
  };

  const handleAuthConfirm = (code: string) => {
    console.log("Transfer confirmed with 2FA code:", { 
      currency, 
      amount, 
      transferMethod, 
      keyType, 
      pixKey, 
      address, 
      authCode: code 
    });
    setShowAuthDialog(false);
    // Here you would typically process the transfer
  };

  const handleAuthClose = () => {
    setShowAuthDialog(false);
  };

  const getTransferMethods = () => {
    if (currency === "BRL") {
      return [
        {
          value: "pix",
          icon: <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm flex items-center justify-center">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  </div>
                </div>,
          title: "Transferência por Chave (PIX)",
          description: "Envie em tempo real, sem espera - Taxa 0.00%"
        }
      ];
    } else {
      return [
        {
          value: "bloobank",
          icon: <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Banknote className="w-4 h-4 text-white" />
                </div>,
          title: "Transferência Bloobank",
          description: "Envie em tempo real e mundialmente - Taxa 0.50%"
        },
        {
          value: "crypto",
          icon: <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                  <Coins className="w-4 h-4 text-white" />
                </div>,
          title: "Transferência Criptomoeda",
          description: "Transfira via blockchain, em tempo real - Taxa 0.00%"
        }
      ];
    }
  };

  const shouldShowKeyType = currency === "BRL" && transferMethod === "pix" && amount;
  const shouldShowPixKey = shouldShowKeyType && keyType;
  const shouldShowAddress = currency !== "BRL" && transferMethod && amount;

  const getPixKeyPlaceholder = () => {
    switch (keyType) {
      case "cpf":
        return "000.000.000-00";
      case "cnpj":
        return "00.000.000/0000-00";
      case "phone":
        return "(11) 99999-9999";
      case "email":
        return "exemplo@email.com";
      case "random":
        return "00000000-0000-0000-0000-000000000000";
      default:
        return "Digite a chave PIX";
    }
  };

  const getAddressPlaceholder = () => {
    if (transferMethod === "crypto") {
      return "Digite o endereço da carteira";
    }
    return "Digite o endereço";
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-8xl mx-auto p-6">
          {/* Header */}
          <div className="mb-2">
            <h1 className="text-3xl font-bold text-gray-900">Transferência</h1>
          </div>

          {/* Single Combined Card */}
          <Card className="bg-white border-gray-200 shadow-lg min-h-[650px]">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                {/* Left Side - Transfer Form */}
                <div className="space-y-6">
                  {/* Currency Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="currency" className="text-gray-900 font-medium text-sm">Moeda</Label>
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger className="bg-white border-gray-300 text-gray-900 h-16 text-sm hover:border-gray-400 transition-colors">
                        <div className="flex items-center gap-4 w-full">
                          <div className={`w-10 h-10 ${selectedCurrency.bgColor} rounded-full flex items-center justify-center text-lg font-bold text-white shadow-sm`}>
                            {selectedCurrency.flag}
                          </div>
                          <div className="flex flex-col items-start flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-gray-900 text-base">{selectedCurrency.code}</span>
                              <span className="text-gray-500 text-sm">{selectedCurrency.name}</span>
                            </div>
                            <span className="text-sm text-gray-400">{selectedCurrency.balance}</span>
                          </div>
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-white border-gray-200 shadow-lg min-w-[400px]">
                        {currencies.map((curr) => (
                          <SelectItem 
                            key={curr.code} 
                            value={curr.code} 
                            className="text-gray-900 hover:bg-gray-50 py-4 px-4 cursor-pointer"
                          >
                            <div className="flex items-center gap-4 w-full">
                              <div className={`w-10 h-10 ${curr.bgColor} rounded-full flex items-center justify-center text-lg font-bold text-white shadow-sm`}>
                                {curr.flag}
                              </div>
                              <div className="flex flex-col items-start flex-1">
                                <div className="flex items-center gap-2 w-full">
                                  <span className="font-semibold text-gray-900 text-base">{curr.code}</span>
                                  <span className="text-gray-500 text-sm">{curr.name}</span>
                                </div>
                                <span className="text-sm text-gray-400">{curr.balance}</span>
                              </div>
                              {currency === curr.code && (
                                <Check className="w-5 h-5 text-emerald-600 ml-auto" />
                              )}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Amount Input */}
                  <div className="space-y-2">
                    <Label htmlFor="amount" className="text-gray-900 font-medium text-sm">Valor</Label>
                    <Input
                      id="amount"
                      placeholder="100,00 - 10.000,00"
                      value={amount}
                      onChange={handleAmountChange}
                      className="bg-white border-gray-300 text-gray-900 placeholder-gray-400 h-14 text-sm hover:border-gray-400 transition-colors"
                    />
                  </div>

                  {/* Transfer Method */}
                  <div className="space-y-2">
                    <Label htmlFor="transfer-method" className="text-gray-900 font-medium text-sm">Transferir Com</Label>
                    <Select value={transferMethod} onValueChange={setTransferMethod}>
                      <SelectTrigger className="bg-white border-gray-300 text-gray-900 h-14 text-sm hover:border-gray-400 transition-colors">
                        <SelectValue placeholder="Pesquisar método" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-gray-200 shadow-lg z-50">
                        {getTransferMethods().map((method) => (
                          <SelectItem key={method.value} value={method.value} className="text-gray-900 hover:bg-gray-50 py-3 px-4 cursor-pointer">
                            <div className="flex items-center gap-3 w-full">
                              {method.icon}
                              <div className="flex flex-col items-start flex-1">
                                <span className="font-medium text-gray-900 text-sm">{method.title}</span>
                                <span className="text-xs text-gray-500">{method.description}</span>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Key Type Selection - Only show for BRL + PIX + Amount filled */}
                  {shouldShowKeyType && (
                    <div className="space-y-2">
                      <Label htmlFor="key-type" className="text-gray-900 font-medium text-sm">Tipo de Chave</Label>
                      <Select value={keyType} onValueChange={setKeyType}>
                        <SelectTrigger className="bg-white border-gray-300 text-gray-900 h-14 text-sm hover:border-gray-400 transition-colors">
                          <SelectValue placeholder="Pesquisar tipo" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200 shadow-lg z-50">
                          <SelectItem value="cpf" className="text-gray-900 hover:bg-gray-50 py-3 px-4 cursor-pointer">
                            <div className="flex items-center gap-3 w-full">
                              <User className="w-5 h-5 text-gray-600" />
                              <div className="flex flex-col items-start flex-1">
                                <span className="font-medium text-gray-900 text-sm">CPF</span>
                                <span className="text-xs text-gray-500">Chave do tipo CPF</span>
                              </div>
                            </div>
                          </SelectItem>
                          <SelectItem value="cnpj" className="text-gray-900 hover:bg-gray-50 py-3 px-4 cursor-pointer">
                            <div className="flex items-center gap-3 w-full">
                              <Building className="w-5 h-5 text-gray-600" />
                              <div className="flex flex-col items-start flex-1">
                                <span className="font-medium text-gray-900 text-sm">CNPJ</span>
                                <span className="text-xs text-gray-500">Chave do tipo CNPJ</span>
                              </div>
                            </div>
                          </SelectItem>
                          <SelectItem value="phone" className="text-gray-900 hover:bg-gray-50 py-3 px-4 cursor-pointer">
                            <div className="flex items-center gap-3 w-full">
                              <Phone className="w-5 h-5 text-gray-600" />
                              <div className="flex flex-col items-start flex-1">
                                <span className="font-medium text-gray-900 text-sm">Celular</span>
                                <span className="text-xs text-gray-500">Chave do tipo telefone</span>
                              </div>
                            </div>
                          </SelectItem>
                          <SelectItem value="email" className="text-gray-900 hover:bg-gray-50 py-3 px-4 cursor-pointer">
                            <div className="flex items-center gap-3 w-full">
                              <Mail className="w-5 h-5 text-gray-600" />
                              <div className="flex flex-col items-start flex-1">
                                <span className="font-medium text-gray-900 text-sm">E-mail</span>
                                <span className="text-xs text-gray-500">Chave do tipo e-mail</span>
                              </div>
                            </div>
                          </SelectItem>
                          <SelectItem value="random" className="text-gray-900 hover:bg-gray-50 py-3 px-4 cursor-pointer">
                            <div className="flex items-center gap-3 w-full">
                              <Key className="w-5 h-5 text-gray-600" />
                              <div className="flex flex-col items-start flex-1">
                                <span className="font-medium text-gray-900 text-sm">Chave Aleatória</span>
                                <span className="text-xs text-gray-500">Chave aleatória</span>
                              </div>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* PIX Key Input - Only show after key type is selected */}
                  {shouldShowPixKey && (
                    <div className="space-y-2">
                      <Label htmlFor="pix-key" className="text-gray-900 font-medium text-sm">Chave PIX</Label>
                      <Input
                        id="pix-key"
                        placeholder={getPixKeyPlaceholder()}
                        value={pixKey}
                        onChange={(e) => setPixKey(e.target.value)}
                        className="bg-white border-gray-300 text-gray-900 placeholder-gray-400 h-14 text-sm hover:border-gray-400 transition-colors"
                      />
                    </div>
                  )}

                  {/* Address Input - Only show for non-BRL currencies after transfer method and amount */}
                  {shouldShowAddress && (
                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-gray-900 font-medium text-sm">Endereço</Label>
                      <Input
                        id="address"
                        placeholder={getAddressPlaceholder()}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="bg-white border-gray-300 text-gray-900 placeholder-gray-400 h-14 text-sm hover:border-gray-400 transition-colors"
                      />
                    </div>
                  )}

                  {/* Continue Button */}
                  <Button 
                    onClick={handleContinue}
                    disabled={!isFormValid()}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 h-12 text-sm mt-8 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Continuar
                  </Button>
                </div>

                {/* Right Side - Minhas Chaves */}
                <div className="space-y-4">
                  {savedKeys.map((item, index) => {
                    if (item.type === "header") {
                      return (
                        <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900 text-sm">{item.title}</h3>
                            <p className="text-xs text-gray-500">{item.description}</p>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div 
                        key={index} 
                        className={`flex items-start gap-3 p-4 rounded-lg border border-gray-200 ${
                          item.clickable 
                            ? 'bg-white hover:bg-gray-50 cursor-pointer transition-colors' 
                            : 'bg-gray-50'
                        }`}
                        onClick={item.clickable && item.key ? () => handleCopyKey(item.key!) : undefined}
                      >
                        <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 text-sm">{item.title}</h3>
                          {item.key && (
                            <p className="text-xs text-gray-600 font-mono break-all">{item.key}</p>
                          )}
                        </div>
                        {item.clickable && (
                          <Copy className="w-4 h-4 text-gray-400 hover:text-gray-600 flex-shrink-0 mt-0.5" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Two Factor Auth Dialog */}
      <TwoFactorAuthDialog
        isOpen={showAuthDialog}
        onClose={handleAuthClose}
        onConfirm={handleAuthConfirm}
      />
    </>
  );
};

export default Transfers;
