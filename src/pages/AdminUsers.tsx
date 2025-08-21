import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserPlus, Shield, Settings, EyeIcon, EyeOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const AdminUsers = () => {
  const [showValues, setShowValues] = useState(true);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Administrador</h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-gray-600 font-medium">Gerenciamento em tempo real</p>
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

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total de Usuários</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {showValues ? '1,247' : '••••'}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {showValues ? '+12% desde o último mês' : '••••••••••'}
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Usuários Ativos</CardTitle>
            <UserPlus className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {showValues ? '1,089' : '••••'}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {showValues ? '87% do total' : '•••••••••'}
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Administradores</CardTitle>
            <Shield className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {showValues ? '23' : '••'}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {showValues ? 'Acesso total ao sistema' : '•••••••••••••••••••'}
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pendências</CardTitle>
            <Settings className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {showValues ? '15' : '••'}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {showValues ? 'Aprovações necessárias' : '••••••••••••••••••'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Seção de Gerenciar Usuários */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Gerenciar Usuários</h2>
          <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
            <UserPlus className="mr-2 h-4 w-4" />
            Adicionar Usuário
          </Button>
        </div>

        <Card className="border-0 shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Usuários da Conta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Admin User */}
            <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
              <div className="flex items-center space-x-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-gray-900">João Silva</h3>
                    <span className="px-2 py-1 text-xs font-medium bg-emerald-100 text-emerald-800 rounded-full">
                      Admin
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">joao@empresa.com</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Button variant="outline" size="sm" className="text-xs">
                      Transferências
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs">
                      Visualizar
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs">
                      Editar
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-700">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-700">
                  <Users className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Operador User */}
            <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
              <div className="flex items-center space-x-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-gray-900">Maria Santos</h3>
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      Operador
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">maria@empresa.com</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Button variant="outline" size="sm" className="text-xs">
                      Visualizar
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs">
                      Transferências
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-700">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-700">
                  <Users className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Seções Principais */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <Card className="border-0 shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Atividade Recente</CardTitle>
            <CardDescription>Últimas ações dos usuários</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Usuário joão.silva@empresa.com criado</p>
                <p className="text-xs text-gray-500">2 minutos atrás</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Permissões atualizadas para maria.costa@empresa.com</p>
                <p className="text-xs text-gray-500">15 minutos atrás</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Conta admin.teste@orion.com desativada</p>
                <p className="text-xs text-gray-500">1 hora atrás</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Tentativa de acesso negada para user.bloqueado@test.com</p>
                <p className="text-xs text-gray-500">2 horas atrás</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminUsers;