
import { ReactNode } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CreditCard, LogOut } from "lucide-react";

interface CompanyPopoverProps {
  children: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CompanyPopover({ children, open, onOpenChange }: CompanyPopoverProps) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        {children}
      </PopoverTrigger>
      <PopoverContent 
        className="w-56 p-3 bg-white border border-gray-100 shadow-md" 
        side="right" 
        align="end"
        sideOffset={12}
        avoidCollisions={true}
        collisionPadding={8}
      >
        <div className="flex items-center gap-2 mb-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-teal-100 text-teal-600 text-xs font-medium">
              NL
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-800 text-sm truncate">
              Neopag Intermediacoes
            </h3>
          </div>
        </div>
        
        <div className="space-y-1">
          <Button 
            variant="ghost" 
            size="sm"
            className="w-full justify-start gap-2 h-8 text-xs text-gray-600 hover:bg-gray-50 font-normal"
            onClick={() => onOpenChange(false)}
          >
            <CreditCard className="h-3 w-3" />
            Dados da Conta
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm"
            className="w-full justify-start gap-2 h-8 text-xs text-gray-600 hover:bg-gray-50 font-normal"
            onClick={() => onOpenChange(false)}
          >
            <LogOut className="h-3 w-3" />
            Sair
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
