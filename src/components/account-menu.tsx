
import { User, Moon, Sun, Shield, Settings, LogOut, FileUser } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { useNavigate } from "react-router-dom";

export function AccountMenu() {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="gap-2 text-gray-900 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300 font-medium"
        >
          <User className="w-4 h-4 text-gray-900" />
          Minha Conta
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="w-56 bg-white border border-gray-200 shadow-lg" 
        align="end"
        sideOffset={8}
      >
        <DropdownMenuItem 
          className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 cursor-pointer"
          onClick={() => navigate('/profile')}
        >
          <FileUser className="w-4 h-4" />
          <span>Dados da conta</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 cursor-pointer"
          onClick={() => navigate('/security')}
        >
          <Shield className="w-4 h-4" />
          <span>Segurança</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 cursor-pointer"
          onClick={() => navigate('/credentials')}
        >
          <Settings className="w-4 h-4" />
          <span>Configurações</span>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator className="my-1 bg-gray-100" />
        
        <DropdownMenuItem 
          className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 cursor-pointer"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? (
            <>
              <Moon className="w-4 h-4" />
              <span>Modo Escuro</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4" />
              <span>Modo Escuro</span>
            </>
          )}
        </DropdownMenuItem>
        
        <DropdownMenuSeparator className="my-1 bg-gray-100" />
        
        <DropdownMenuItem className="flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 cursor-pointer">
          <LogOut className="w-4 h-4" />
          <span>Sair</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
