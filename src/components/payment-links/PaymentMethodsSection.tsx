
import { Checkbox } from "@/components/ui/checkbox";

interface PaymentMethodsSectionProps {
  paymentMethods: {
    pix: boolean;
    card: boolean;
    boleto: boolean;
  };
  onPaymentMethodChange: (method: string, checked: boolean) => void;
}

export const PaymentMethodsSection = ({ paymentMethods, onPaymentMethodChange }: PaymentMethodsSectionProps) => {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-4 block">Formas de Pagamento</label>
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <Checkbox 
            id="pix"
            checked={paymentMethods.pix}
            onCheckedChange={(checked) => onPaymentMethodChange('pix', checked as boolean)}
            className="border-teal-600 data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
          />
          <label htmlFor="pix" className="text-sm text-gray-700 font-medium">PIX</label>
        </div>
        <div className="flex items-center space-x-3">
          <Checkbox 
            id="card"
            checked={paymentMethods.card}
            onCheckedChange={(checked) => onPaymentMethodChange('card', checked as boolean)}
            className="border-teal-600 data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
          />
          <label htmlFor="card" className="text-sm text-gray-700 font-medium">Cartão</label>
        </div>
        <div className="flex items-center space-x-3">
          <Checkbox 
            id="boleto"
            checked={paymentMethods.boleto}
            onCheckedChange={(checked) => onPaymentMethodChange('boleto', checked as boolean)}
            className="border-teal-600 data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
          />
          <label htmlFor="boleto" className="text-sm text-gray-700 font-medium">Boleto</label>
        </div>
      </div>
    </div>
  );
};
