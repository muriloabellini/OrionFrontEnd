
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, LogOut, Chrome, Globe, Monitor, Smartphone } from "lucide-react";

const Security = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Segurança</h1>
        <p className="text-gray-600 mt-2">Gerencie as configurações de segurança da sua conta</p>
      </div>

      <Card className="bg-white">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl text-gray-900">Autenticação em duas etapas</CardTitle>
          <CardDescription>Aproveite um login mais rápido e muito mais seguro.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-900 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Aplicativo de Autenticação</h3>
                <div className="flex items-center gap-2 text-green-400 mb-4">
                  <Check className="w-4 h-4" />
                  <span className="text-sm">Autenticação em duas etapas está ativada</span>
                </div>
              </div>
              <Button 
                variant="default" 
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Remover aplicativo autenticador
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl text-gray-900">Sessões do Usuário</CardTitle>
          <CardDescription>Gerencie as sessões ativas de sua conta.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border border-green-500 rounded-lg p-4 bg-green-50/30">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">IP: 177.96.27.198</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Localização: Itajaí/SC/BR</span>
                </div>
                <div className="flex items-center gap-2">
                  <Chrome className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Navegador: Chrome</span>
                </div>
                <div className="flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">SO: MacOS</span>
                </div>
                <div className="text-sm text-gray-600">
                  Última atividade: 16/06/2025, 19:37:40
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                  Sessão Atual
                </span>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">IP: 172.225.83.33</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Localização: São Paulo/SP/BR</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Navegador: Safari</span>
                </div>
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">SO: iOS</span>
                </div>
                <div className="text-sm text-gray-600">
                  Última atividade: 16/06/2025, 19:30:43
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="destructive" 
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Desconectar
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Security;
