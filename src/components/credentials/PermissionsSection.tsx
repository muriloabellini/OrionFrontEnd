import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Trash2, Shield, Edit } from "lucide-react";
import { AddUserDialog } from "./AddUserDialog";
import TwoFactorAuthDialog from "../TwoFactorAuthDialog";
import { useState } from "react";

export const PermissionsSection = () => {
  const [showAddUserDialog, setShowAddUserDialog] = useState(false);
  const [showTwoFactorDialog, setShowTwoFactorDialog] = useState(false);
  const [pendingUserData, setPendingUserData] = useState<{ name: string; email: string; role: string } | null>(null);
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "João Silva",
      email: "joao@empresa.com",
      role: "Admin",
      permissions: ["Transferências", "Visualizar", "Editar"]
    },
    {
      id: 2,
      name: "Maria Santos",
      email: "maria@empresa.com",
      role: "Operador",
      permissions: ["Visualizar", "Transferências"]
    }
  ]);

  const handleAddUser = (userData: { name: string; email: string; role: string }) => {
    // Primeiro salva os dados temporariamente e abre o 2FA
    setPendingUserData(userData);
    setShowAddUserDialog(false);
    setShowTwoFactorDialog(true);
  };

  const handleTwoFactorConfirm = (code: string) => {
    // Confirma o 2FA e adiciona o usuário
    if (pendingUserData) {
      const newUser = {
        id: users.length + 1,
        name: pendingUserData.name,
        email: pendingUserData.email,
        role: pendingUserData.role,
        permissions: ["Visualizar"] // Permissões básicas, podem ser expandidas baseadas na role
      };
      setUsers([...users, newUser]);
      setPendingUserData(null);
    }
    setShowTwoFactorDialog(false);
  };

  const handleTwoFactorClose = () => {
    setShowTwoFactorDialog(false);
    setPendingUserData(null);
  };

  return (
    <div className="space-y-6">
      <Card className="border-0 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Gerenciar Usuários</h2>
          <Button 
            className="bg-emerald-500 hover:bg-emerald-600 text-white"
            onClick={() => setShowAddUserDialog(true)}
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Adicionar Usuário
          </Button>
        </div>
        <div className="space-y-4 mb-6">
          <h3 className="text-lg font-medium text-gray-900">Usuários da Conta</h3>
          {users.map((user) => (
            <div key={user.id} className="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-medium text-gray-900">{user.name}</h4>
                  <Badge variant={user.role === "Admin" ? "default" : "secondary"}>
                    {user.role}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">{user.email}</p>
                <div className="flex gap-2">
                  {user.permissions.map((permission) => (
                    <Badge key={permission} variant="outline" className="text-xs">
                      {permission}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <AddUserDialog 
        isOpen={showAddUserDialog}
        onClose={() => setShowAddUserDialog(false)}
        onAddUser={handleAddUser}
      />

      <TwoFactorAuthDialog
        isOpen={showTwoFactorDialog}
        onClose={handleTwoFactorClose}
        onConfirm={handleTwoFactorConfirm}
      />
    </div>
  );
};