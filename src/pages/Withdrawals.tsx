
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowDownCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Withdrawals = () => {
  const { toast } = useToast();
  const availableAmount = 1250.75;
  
  const withdrawals = [
    {
      id: "1",
      date: "2024-03-20",
      amount: "R$ 500,00",
      status: "Concluído",
    },
    {
      id: "2",
      date: "2024-03-15",
      amount: "R$ 1.000,00",
      status: "Concluído",
    },
    {
      id: "3",
      date: "2024-03-10",
      amount: "R$ 750,00",
      status: "Em processamento",
    },
  ];

  const handleWithdrawalRequest = () => {
    toast({
      title: "Solicitação de saque enviada",
      description: "Você receberá uma notificação quando o saque for processado.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Concluído":
        return "text-green-500 dark:text-green-400";
      case "Em processamento":
        return "text-yellow-500 dark:text-yellow-400";
      default:
        return "text-gray-500 dark:text-gray-400";
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Saques</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Gerencie seus saques</p>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Saldo disponível para saque</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              R$ {availableAmount.toFixed(2)}
            </p>
          </div>
          <Button onClick={handleWithdrawalRequest} className="gap-2">
            <ArrowDownCircle className="w-4 h-4" />
            Solicitar Saque
          </Button>
        </div>
      </Card>

      <div>
        <h2 className="text-xl font-semibold mb-4 dark:text-white">Últimos saques</h2>
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {withdrawals.map((withdrawal) => (
                <TableRow key={withdrawal.id}>
                  <TableCell>{withdrawal.date}</TableCell>
                  <TableCell>{withdrawal.amount}</TableCell>
                  <TableCell className={getStatusColor(withdrawal.status)}>
                    {withdrawal.status}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
};

export default Withdrawals;
