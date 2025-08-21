
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Save } from "lucide-react";
import { PaymentMethodsSection } from "./PaymentMethodsSection";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FormFieldsSection } from "./FormFieldsSection";
import { SubscriptionSection } from "./SubscriptionSection";
import { LinkSettingsSection } from "./LinkSettingsSection";

interface PaymentLink {
  id: string;
  description: string;
  amount: string;
  methods: string[];
  url: string;
}

interface PaymentLinkFormData {
  name: string;
  product: string;
  value: string;
  description: string;
  paymentMethods: {
    pix: boolean;
    card: boolean;
    boleto: boolean;
  };
  requestAddress: boolean;
  active: boolean;
  linkColor: string;
  isSubscription: boolean;
}

interface PaymentLinkDetailsDialogProps {
  link: PaymentLink | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: PaymentLinkFormData) => void;
}

export const PaymentLinkDetailsDialog = ({ 
  link, 
  isOpen, 
  onClose, 
  onSave 
}: PaymentLinkDetailsDialogProps) => {
  const [formData, setFormData] = useState<PaymentLinkFormData>({
    name: link?.description || "",
    product: link?.description || "",
    value: link?.amount || "",
    description: link?.description || "",
    paymentMethods: {
      pix: link?.methods.includes("PIX") || false,
      card: link?.methods.includes("Cartão") || false,
      boleto: link?.methods.includes("Boleto") || false,
    },
    requestAddress: false,
    active: true,
    linkColor: "#9025EF",
    isSubscription: false,
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePaymentMethodChange = (method: string, checked: boolean) => {
    setFormData(prev => {
      const newPaymentMethods = {
        ...prev.paymentMethods,
        [method]: checked
      };
      
      // Se o cartão for desmarcado, desabilitar assinatura
      if (method === 'card' && !checked) {
        return {
          ...prev,
          paymentMethods: newPaymentMethods,
          isSubscription: false
        };
      }
      
      return {
        ...prev,
        paymentMethods: newPaymentMethods
      };
    });
  };

  const handleSubscriptionChange = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      isSubscription: checked
    }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  if (!link) return null;

  return (
    <TooltipProvider>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="bg-white border-2 border-gray-200 max-w-3xl w-[85vw] max-h-[90vh] overflow-hidden p-8">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-gray-900 text-xl font-semibold">
                Detalhes do Link de Pagamento
              </DialogTitle>
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-700">Ativo</span>
                <Switch 
                  checked={formData.active}
                  onCheckedChange={(checked) => handleInputChange('active', checked)}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            </div>
          </DialogHeader>
          
          <ScrollArea className="h-[calc(90vh-160px)] pr-4">
            <div className="space-y-6 pt-4">
              <FormFieldsSection 
                formData={formData}
                onInputChange={handleInputChange}
              />

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">URL do Link</label>
                <Input 
                  value={link.url}
                  readOnly
                  className="bg-gray-50 border-gray-300 text-gray-600 font-mono"
                />
              </div>

              <PaymentMethodsSection 
                paymentMethods={formData.paymentMethods}
                onPaymentMethodChange={handlePaymentMethodChange}
              />

              <SubscriptionSection 
                isVisible={formData.paymentMethods.card}
                isSubscription={formData.isSubscription}
                onSubscriptionChange={handleSubscriptionChange}
              />

              <LinkSettingsSection 
                requestAddress={formData.requestAddress}
                linkColor={formData.linkColor}
                onInputChange={handleInputChange}
                hideActive={true}
              />

              <div className="flex gap-3">
                <Button 
                  variant="outline"
                  className="flex-1"
                  onClick={onClose}
                >
                  Cancelar
                </Button>
                <Button 
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2"
                  onClick={handleSave}
                >
                  <Save className="w-4 h-4" />
                  Salvar Alterações
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  );
};
