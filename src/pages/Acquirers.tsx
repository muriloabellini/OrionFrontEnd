import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

interface Acquirer {
  id: string;
  name: string;
  code: string;
  avatar: string;
  createdAt: string;
}

interface PaymentMethods {
  pix: string | null;
  card: string | null;
  boleto: string | null;
}

const acquirers: Acquirer[] = [
  {
    id: "1",
    name: "Conta HAWKPAY (Hopy 2)",
    code: "HAWKPAY",
    avatar: "CH",
    createdAt: "18/07/2025"
  },
  {
    id: "2",
    name: "Conta UNICOPAY",
    code: "UNICOPAY",
    avatar: "CU",
    createdAt: "15/07/2025"
  },
  {
    id: "3",
    name: "Conta VEXYNPAYMENTS",
    code: "VEXYNPAYMENTS",
    avatar: "CV",
    createdAt: "01/07/2025"
  },
  {
    id: "4",
    name: "Conta SIMPAY (Global)",
    code: "SIMPAY",
    avatar: "CS",
    createdAt: "30/06/2025"
  },
  {
    id: "5",
    name: "Conta FYNTRA",
    code: "FYNTRA",
    avatar: "CF",
    createdAt: "27/06/2025"
  },
  {
    id: "6",
    name: "Conta SIMPAY",
    code: "SIMPAY",
    avatar: "CS",
    createdAt: "16/06/2025"
  },
  {
    id: "7",
    name: "Conta PLUGGOU",
    code: "PLUGGOU",
    avatar: "CP",
    createdAt: "11/06/2025"
  }
];

const getAvatarColor = () => {
  return "bg-teal-600";
};

export default function Acquirers() {
  const [defaultMethods, setDefaultMethods] = useState<PaymentMethods>({
    pix: "1", // HAWKPAY como padrão para PIX
    card: null,
    boleto: null
  });
  
  const [selectedAcquirer, setSelectedAcquirer] = useState<Acquirer | null>(null);

  const handleMethodChange = (method: keyof PaymentMethods, acquirerId: string) => {
    setDefaultMethods(prev => ({
      ...prev,
      [method]: prev[method] === acquirerId ? null : acquirerId
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Adquirentes</h1>
          <p className="text-gray-600 mt-1">
            Configure as adquirentes padrão para cada método de pagamento
          </p>
        </div>
      </div>

      <Card className="border-gray-200/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Configuração de Adquirentes
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Adquirente
                  </th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    PIX
                  </th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Cartão
                  </th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Boleto
                  </th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Data de Criação
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {acquirers.map((acquirer, index) => (
                  <tr key={acquirer.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer" onClick={() => setSelectedAcquirer(acquirer)}>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className={`${getAvatarColor()} text-white font-semibold text-sm`}>
                            {acquirer.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">
                            {acquirer.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            {acquirer.code}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Switch
                        checked={defaultMethods.pix === acquirer.id}
                        onCheckedChange={() => handleMethodChange('pix', acquirer.id)}
                        className="data-[state=checked]:bg-teal-600"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Switch
                        checked={defaultMethods.card === acquirer.id}
                        onCheckedChange={() => handleMethodChange('card', acquirer.id)}
                        className="data-[state=checked]:bg-teal-600"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Switch
                        checked={defaultMethods.boleto === acquirer.id}
                        onCheckedChange={() => handleMethodChange('boleto', acquirer.id)}
                        className="data-[state=checked]:bg-teal-600"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-sm text-gray-600">
                        {acquirer.createdAt}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedAcquirer} onOpenChange={() => setSelectedAcquirer(null)}>
        <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">
              Editar Conta {selectedAcquirer?.name}
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-2">
              Atualize configurações e taxas de custo da adquirente para cálculo de lucro no dashboard principal
            </p>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto space-y-6 py-4">
            <div>
              <Label htmlFor="acquirer-name" className="text-sm font-medium">
                Nome adquirente (opcional)
              </Label>
              <Input
                id="acquirer-name"
                defaultValue={selectedAcquirer?.name}
                className="mt-1"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">Ativar Retentativa de Cartão</div>
                  <p className="text-sm text-gray-600 mt-1">
                    Se ativo, esta adquirente será usada nas retentativas de cartão
                  </p>
                </div>
                <Switch className="data-[state=checked]:bg-teal-600" />
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">Ativar Retentativa de Pix</div>
                  <p className="text-sm text-gray-600 mt-1">
                    Se ativo, esta adquirente será usada nas retentativas de pix
                  </p>
                </div>
                <Switch className="data-[state=checked]:bg-teal-600" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="pix-fixed" className="text-sm font-medium">
                  PIX (Taxa fixa)
                </Label>
                <Input
                  id="pix-fixed"
                  placeholder="R$ 0,00"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="pix-variable" className="text-sm font-medium">
                  PIX (Taxa variável)
                </Label>
                <Input
                  id="pix-variable"
                  placeholder="0,00%"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="boleto-fixed" className="text-sm font-medium">
                  Boleto (Taxa fixa)
                </Label>
                <Input
                  id="boleto-fixed"
                  placeholder="R$ 0,00"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="boleto-variable" className="text-sm font-medium">
                  Boleto (Taxa variável)
                </Label>
                <Input
                  id="boleto-variable"
                  placeholder="0,00%"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="card-fixed" className="text-sm font-medium">
                  Cartão (Taxa fixa)
                </Label>
                <Input
                  id="card-fixed"
                  placeholder="R$ 0,00"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="pre-chargeback" className="text-sm font-medium">
                  Custo de pré-chargeback
                </Label>
                <Input
                  id="pre-chargeback"
                  placeholder="R$ 0,00"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="card-cash" className="text-sm font-medium">
                  Cartão (à vista)
                </Label>
                <Input
                  id="card-cash"
                  placeholder="0,00%"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-900">Taxas de Parcelamento</h4>
              <div className="grid grid-cols-2 gap-4">
                {Array.from({ length: 11 }, (_, i) => i + 2).map((installments) => (
                  <div key={installments}>
                    <Label htmlFor={`card-${installments}x`} className="text-sm font-medium">
                      Cartão {installments} parcelas
                    </Label>
                    <Input
                      id={`card-${installments}x`}
                      placeholder="0,00%"
                      className="mt-1"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center p-6 border-t border-gray-200 bg-white">
            <Button 
              className="bg-teal-600 hover:bg-teal-700 text-white px-6"
              onClick={() => setSelectedAcquirer(null)}
            >
              Confirmar Alterações
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}