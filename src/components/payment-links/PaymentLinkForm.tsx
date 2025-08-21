
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PaymentMethodsSection } from "./PaymentMethodsSection";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FormFieldsSection } from "./FormFieldsSection";
import { ProductImageUpload } from "./ProductImageUpload";
import { SubscriptionSection } from "./SubscriptionSection";
import { LinkSettingsSection } from "./LinkSettingsSection";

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

interface PaymentLinkFormProps {
  onSubmit: (data: PaymentLinkFormData) => void;
  activeState?: boolean;
}

export const PaymentLinkForm = ({ onSubmit, activeState = true }: PaymentLinkFormProps) => {
  const [formData, setFormData] = useState<PaymentLinkFormData>({
    name: "",
    product: "",
    value: "",
    description: "",
    paymentMethods: {
      pix: false,
      card: false,
      boleto: false,
    },
    requestAddress: false,
    active: activeState,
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

  const handleSubmit = () => {
    onSubmit({ ...formData, active: activeState });
  };

  return (
    <TooltipProvider>
      <ScrollArea className="h-[calc(90vh-160px)] pr-4">
        <div className="space-y-6 pt-4">
          <FormFieldsSection 
            formData={formData}
            onInputChange={handleInputChange}
          />

          <ProductImageUpload />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <PaymentMethodsSection 
                paymentMethods={formData.paymentMethods}
                onPaymentMethodChange={handlePaymentMethodChange}
              />

              <SubscriptionSection 
                isVisible={formData.paymentMethods.card}
                isSubscription={formData.isSubscription}
                onSubscriptionChange={handleSubscriptionChange}
              />
            </div>

            <div className="space-y-8">
              <LinkSettingsSection 
                requestAddress={formData.requestAddress}
                linkColor={formData.linkColor}
                onInputChange={handleInputChange}
                hideActive={true}
              />
            </div>
          </div>

          <Button 
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-lg"
            onClick={handleSubmit}
          >
            Criar Link
          </Button>
        </div>
      </ScrollArea>
    </TooltipProvider>
  );
};
