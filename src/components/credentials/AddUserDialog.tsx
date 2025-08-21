import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { UserPlus } from "lucide-react";

interface AddUserDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAddUser: (userData: { name: string; email: string; role: string }) => void;
}

const roles = {
  gerente: {
    name: "Gerente",
    description: "Todas as permissões, exceto reset da chave de API e realização de saque",
    permissions: ["Visualizar", "Transferências", "Editar", "Configurações", "Relatórios"]
  },
  desenvolvedor: {
    name: "Desenvolvedor", 
    description: "Cria integrações. Visualiza vendas, configurações da conta e registros da equipe",
    permissions: ["Visualizar", "Integrações", "Configurações", "Logs"]
  },
  financeiro: {
    name: "Financeiro",
    description: "Acesso ao extrato, resumo e transferências. Também visualiza, cria, cancela e exporta vendas",
    permissions: ["Visualizar", "Transferências", "Extrato", "Vendas", "Exportar"]
  },
  vendedor: {
    name: "Vendedor",
    description: "Cria e visualiza links de pagamento",
    permissions: ["Visualizar", "Links de Pagamento"]
  },
  observador: {
    name: "Observador", 
    description: "Visualiza vendas. Exporta vendas",
    permissions: ["Visualizar", "Exportar"]
  },
  operador: {
    name: "Operador",
    description: "Cria, visualiza, cancela vendas e exporta dados",
    permissions: ["Visualizar", "Vendas", "Cancelar", "Exportar"]
  }
};

export const AddUserDialog = ({ isOpen, onClose, onAddUser }: AddUserDialogProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.role) {
      onAddUser(formData);
      setFormData({ name: "", email: "", role: "" });
      onClose();
    }
  };

  const selectedRole = formData.role ? roles[formData.role as keyof typeof roles] : null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="border border-gray-200 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-gray-900 flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Adicionar Usuário
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label className="text-gray-700">Nome Completo</Label>
            <Input 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Digite o nome completo" 
              className="border-gray-200 text-gray-900 mt-1"
              required
            />
          </div>
          
          <div>
            <Label className="text-gray-700">Email</Label>
            <Input 
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="usuario@empresa.com" 
              className="border-gray-200 text-gray-900 mt-1"
              required
            />
          </div>
          
          <div>
            <Label className="text-gray-700">Função</Label>
            <select 
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full px-3 py-2 mt-1 border border-gray-200 rounded-md text-gray-900"
              required
            >
              <option value="">Selecione uma função</option>
              {Object.entries(roles).map(([key, role]) => (
                <option key={key} value={key}>{role.name}</option>
              ))}
            </select>
          </div>

          {selectedRole && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">{selectedRole.name}</h4>
              <p className="text-sm text-gray-600 mb-3">{selectedRole.description}</p>
              <div className="flex flex-wrap gap-2">
                {selectedRole.permissions.map((permission) => (
                  <Badge key={permission} variant="outline" className="text-xs">
                    {permission}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="border-gray-200 text-gray-700 hover:bg-gray-50"
              onClick={onClose}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              Adicionar Usuário
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};