
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { PaymentMethodIcon } from "./PaymentMethodIcon";
import { getPaymentMethodColor, formatAmount } from "../utils/transactionUtils";

interface PaymentMethodCellProps {
  method: string;
  amount: string;
  date: string;
}

export const PaymentMethodCell = ({ method, amount, date }: PaymentMethodCellProps) => {
  const amountFormatted = formatAmount(amount);
  
  const getPaymentDescription = () => {
    if (method === "PIX") return "Vencimento instantâneo";
    if (method === "Cartão") return "12x de " + amountFormatted.main.replace(',', '.');
    return "Vence em " + format(new Date(date), "dd/MM", { locale: ptBR });
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 ${getPaymentMethodColor(method)} rounded-lg flex items-center justify-center text-white`}>
        <PaymentMethodIcon method={method} />
      </div>
      <div>
        <div className="font-medium text-gray-900 text-sm">
          {amountFormatted.main}<span className="font-medium">{amountFormatted.cents}</span>
        </div>
        <div className="text-gray-500 text-xs">
          {getPaymentDescription()}
        </div>
      </div>
    </div>
  );
};
