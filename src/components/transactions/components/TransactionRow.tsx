
import { TableCell, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ClientCell } from "./ClientCell";
import { PaymentMethodCell } from "./PaymentMethodCell";
import { StatusBadge } from "./StatusBadge";
import { End2EndCell } from "./End2EndCell";

interface Transaction {
  id: string;
  date: string;
  method: string;
  amount: string;
  status: string;
  document: string;
  end2end: string;
  reference: string;
  cliente?: string;
}

interface TransactionRowProps {
  transaction: Transaction;
  onClick: (transactionId: string) => void;
}

export const TransactionRow = ({ transaction, onClick }: TransactionRowProps) => {
  return (
    <TableRow 
      className="border-gray-100 hover:bg-gray-50 cursor-pointer"
      onClick={() => onClick(transaction.id)}
    >
      <TableCell className="py-4 w-[25%]">
        <ClientCell cliente={transaction.cliente} document={transaction.document} />
      </TableCell>
      <TableCell className="py-4 w-[20%]">
        <PaymentMethodCell 
          method={transaction.method} 
          amount={transaction.amount} 
          date={transaction.date} 
        />
      </TableCell>
      <TableCell className="py-4 w-[15%]">
        <StatusBadge status={transaction.status} />
      </TableCell>
      <TableCell className="py-4 w-[20%]">
        <div className="text-gray-900 text-sm font-medium">
          {format(new Date(transaction.date), "dd 'de' MMM', ' HH:mm", { locale: ptBR })}
        </div>
      </TableCell>
      <TableCell className="py-4 w-[20%]">
        <End2EndCell end2end={transaction.end2end} />
      </TableCell>
    </TableRow>
  );
};
