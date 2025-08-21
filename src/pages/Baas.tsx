import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface BaasProvider {
  id: string;
  name: string;
  code: string;
  avatar: string;
  createdAt: string;
}

const baasProviders: BaasProvider[] = [
  {
    id: "1",
    name: "Conta STONE",
    code: "STONE",
    avatar: "CS",
    createdAt: "20/07/2025"
  },
  {
    id: "2",
    name: "Conta INTER",
    code: "INTER",
    avatar: "CI",
    createdAt: "18/07/2025"
  },
  {
    id: "3",
    name: "Conta ITAU",
    code: "ITAU",
    avatar: "CI",
    createdAt: "15/07/2025"
  },
  {
    id: "4",
    name: "Conta SANTANDER",
    code: "SANTANDER",
    avatar: "CS",
    createdAt: "10/07/2025"
  },
  {
    id: "5",
    name: "Conta BRADESCO",
    code: "BRADESCO",
    avatar: "CB",
    createdAt: "05/07/2025"
  }
];

const getAvatarColor = () => {
  return "bg-teal-600";
};

export default function Baas() {
  const [selectedProvider, setSelectedProvider] = useState<BaasProvider | null>(null);
  const [activeProviders, setActiveProviders] = useState<Record<string, boolean>>({
    "1": true,
    "2": true,
    "3": false,
    "4": true,
    "5": false
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">BaaS</h1>
          <p className="text-gray-600 mt-1">
            Acompanhe todas as suas ({baasProviders.length}) contas BaaS configuradas
          </p>
        </div>
      </div>

      <Card className="border-gray-200/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Configuração de BaaS
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Provedor BaaS
                  </th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Ativo
                  </th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600 uppercase tracking-wide">
                    Data de Criação
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {baasProviders.map((provider) => (
                  <tr key={provider.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer" onClick={() => setSelectedProvider(provider)}>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className={`${getAvatarColor()} text-white font-semibold text-sm`}>
                            {provider.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">
                            {provider.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            {provider.code}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex flex-col items-center space-y-1">
                        <span className="text-xs text-gray-600 uppercase font-medium">ATIVO</span>
                        <Switch
                          checked={activeProviders[provider.id]}
                          onCheckedChange={(checked) => {
                            setActiveProviders(prev => ({
                              ...prev,
                              [provider.id]: checked
                            }));
                          }}
                          className="data-[state=checked]:bg-teal-600"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-sm text-gray-600">
                        {provider.createdAt}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedProvider} onOpenChange={() => setSelectedProvider(null)}>
        <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">
              Editar Conta {selectedProvider?.name}
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-2">
              Atualize configurações e taxas de custo do provedor BaaS
            </p>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto space-y-6 py-4">
            <div>
              <Label htmlFor="provider-name" className="text-sm font-medium">
                Nome (opcional)
              </Label>
              <Input
                id="provider-name"
                defaultValue={selectedProvider?.name}
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fixed-fee" className="text-sm font-medium">
                  Taxa fixa
                </Label>
                <Input
                  id="fixed-fee"
                  placeholder="R$ 0,00"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="variable-fee" className="text-sm font-medium">
                  Taxa variável
                </Label>
                <Input
                  id="variable-fee"
                  placeholder="0,00%"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-900">Regras de Processamento</h4>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">Tentar novamente ao falhar</div>
                  <p className="text-sm text-gray-600 mt-1">
                    Se ativo, tentará novamente em caso de falha no processamento
                  </p>
                </div>
                <Switch className="data-[state=checked]:bg-teal-600" />
              </div>
            </div>
          </div>

          <div className="flex justify-center p-6 border-t border-gray-200 bg-white">
            <Button 
              className="bg-teal-600 hover:bg-teal-700 text-white px-6"
              onClick={() => setSelectedProvider(null)}
            >
              Confirmar Alterações
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}