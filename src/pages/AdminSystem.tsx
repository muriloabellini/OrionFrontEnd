import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Server, Database, Shield, Activity, Settings, AlertTriangle, EyeIcon, EyeOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const AdminSystem = () => {
  const [showValues, setShowValues] = useState(true);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Sistema</h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-gray-600 font-medium">Monitoramento em tempo real</p>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowValues(!showValues)}
          className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300"
        >
          {showValues ? (
            <EyeIcon className="h-5 w-5 text-gray-700" />
          ) : (
            <EyeOffIcon className="h-5 w-5 text-gray-500" />
          )}
        </Button>
      </div>

      {/* Status do Sistema */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Status do Servidor</CardTitle>
            <Server className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800">Online</Badge>
            </div>
            <p className="text-xs text-gray-500 mt-1">99.9% uptime</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Banco de Dados</CardTitle>
            <Database className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">Conectado</Badge>
            </div>
            <p className="text-xs text-gray-500 mt-1">Latência: 12ms</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Segurança</CardTitle>
            <Shield className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">Ativo</Badge>
            </div>
            <p className="text-xs text-gray-500 mt-1">0 ameaças detectadas</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Alertas</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {showValues ? '3' : '•'}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {showValues ? 'Requerem atenção' : '••••••••••••••'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Controles do Sistema */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Controle de Taxas Globais</CardTitle>
            <CardDescription>Configuração de taxas e tarifas do sistema</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 border rounded-lg">
                <label className="text-sm font-medium text-gray-700">Taxa PIX (%)</label>
                <div className="text-lg font-bold text-gray-900">
                  {showValues ? '0.50' : '••••'}
                </div>
              </div>
              <div className="p-3 border rounded-lg">
                <label className="text-sm font-medium text-gray-700">Taxa TED (%)</label>
                <div className="text-lg font-bold text-gray-900">
                  {showValues ? '1.20' : '••••'}
                </div>
              </div>
              <div className="p-3 border rounded-lg">
                <label className="text-sm font-medium text-gray-700">Taxa Cartão (%)</label>
                <div className="text-lg font-bold text-gray-900">
                  {showValues ? '2.90' : '••••'}
                </div>
              </div>
              <div className="p-3 border rounded-lg">
                <label className="text-sm font-medium text-gray-700">Taxa Boleto (R$)</label>
                <div className="text-lg font-bold text-gray-900">
                  {showValues ? '3.50' : '••••'}
                </div>
              </div>
            </div>
            <Button className="w-full">
              <Settings className="mr-2 h-4 w-4" />
              Atualizar Taxas
            </Button>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Logs do Sistema</CardTitle>
            <CardDescription>Registro de eventos e atividades</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3 max-h-64 overflow-y-auto">
              <div className="flex items-start space-x-3 p-2 bg-gray-50 rounded">
                <Activity className="h-4 w-4 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Sistema inicializado com sucesso</p>
                  <p className="text-xs text-gray-500">2025-01-16 14:32:15</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-2 bg-gray-50 rounded">
                <Database className="h-4 w-4 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Backup automático realizado</p>
                  <p className="text-xs text-gray-500">2025-01-16 12:00:00</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-2 bg-gray-50 rounded">
                <Shield className="h-4 w-4 text-purple-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Firewall atualizado</p>
                  <p className="text-xs text-gray-500">2025-01-16 10:15:30</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-2 bg-orange-50 rounded">
                <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Uso elevado de CPU detectado</p>
                  <p className="text-xs text-gray-500">2025-01-16 09:45:12</p>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              Ver Todos os Logs
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card className="border-0 shadow-md bg-white">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">Métricas de Performance</CardTitle>
          <CardDescription>Monitoramento em tempo real do sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">
                {showValues ? '45%' : '•••'}
              </div>
              <div className="text-sm text-gray-600">Uso de CPU</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">
                {showValues ? '67%' : '•••'}
              </div>
              <div className="text-sm text-gray-600">Uso de Memória</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">
                {showValues ? '23%' : '•••'}
              </div>
              <div className="text-sm text-gray-600">Uso de Disco</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSystem;