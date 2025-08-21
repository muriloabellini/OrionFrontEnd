
import { Checkbox } from "@/components/ui/checkbox";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";

interface SubscriptionSectionProps {
  isVisible: boolean;
  isSubscription: boolean;
  onSubscriptionChange: (checked: boolean) => void;
}

export const SubscriptionSection = ({ 
  isVisible, 
  isSubscription, 
  onSubscriptionChange 
}: SubscriptionSectionProps) => {
  if (!isVisible) return null;

  return (
    <div>
      <div className="flex items-center space-x-2 mb-4">
        <label className="text-sm font-medium text-gray-700">Assinatura</label>
        <Tooltip>
          <TooltipTrigger asChild>
            <HelpCircle className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-help" />
          </TooltipTrigger>
          <TooltipContent 
            side="right" 
            align="start"
            className="max-w-sm p-3 text-sm bg-gray-900 text-white border-gray-700"
            sideOffset={8}
          >
            <p>
              Ative esta opção para cobranças recorrentes mensais no cartão. 
              O cliente será automaticamente cobrado todo mês até cancelar a assinatura.
            </p>
          </TooltipContent>
        </Tooltip>
      </div>
      <div className="flex items-center space-x-3">
        <Checkbox 
          id="subscription"
          checked={isSubscription}
          onCheckedChange={onSubscriptionChange}
          className="border-green-500 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
        />
        <label htmlFor="subscription" className="text-sm text-gray-700">
          Ativar cobrança recorrente mensal
        </label>
      </div>
    </div>
  );
};
