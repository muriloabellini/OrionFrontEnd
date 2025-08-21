
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import { TransactionRow } from "./components/TransactionRow";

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

interface TransactionTableProps {
  transactions: Transaction[];
}

export const TransactionTable = ({ transactions }: TransactionTableProps) => {
  const navigate = useNavigate();

  const handleRowClick = (transactionId: string) => {
    navigate(`/transactions/${transactionId}`);
  };

  return (
    <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-white">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50 hover:bg-gray-50 border-gray-200">
            <TableHead className="text-gray-700 font-medium text-sm w-[25%]">CLIENTE</TableHead>
            <TableHead className="text-gray-700 font-medium text-sm w-[20%]">FORMA DE PAGAMENTO</TableHead>
            <TableHead className="text-gray-700 font-medium text-sm w-[15%]">STATUS</TableHead>
            <TableHead className="text-gray-700 font-medium text-sm w-[20%]">DATA DA TRANSAÇÃO</TableHead>
            <TableHead className="text-gray-700 font-medium text-sm w-[20%]">END2END</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => (
            <TransactionRow 
              key={transaction.id} 
              transaction={transaction}
              onClick={handleRowClick}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
