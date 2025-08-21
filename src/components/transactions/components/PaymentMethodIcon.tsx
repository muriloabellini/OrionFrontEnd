
import { CreditCard, Zap, FileText } from "lucide-react";

interface PaymentMethodIconProps {
  method: string;
}

export const PaymentMethodIcon = ({ method }: PaymentMethodIconProps) => {
  switch (method.toLowerCase()) {
    case "pix":
      return <Zap className="w-4 h-4" />;
    case "cartão":
      return <CreditCard className="w-4 h-4" />;
    case "boleto":
      return <FileText className="w-4 h-4" />;
    default:
      return <CreditCard className="w-4 h-4" />;
  }
};
