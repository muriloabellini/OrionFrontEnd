import { Card, CardContent } from "@/components/ui/card";
import { TransactionFilters } from "@/components/transactions/TransactionFilters";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { ConversionChart } from "@/components/dashboard/conversion-chart";
import { useTransactionFilters } from "@/hooks/useTransactionFilters";

const Transactions = () => {
  const transactions = [
    {
      id: "1",
      date: "2024-06-16T14:30:00",
      method: "PIX",
      amount: "R$ 250,00",
      status: "Pago",
      document: "joao.silva@email.com",
      end2end: "E12345678901234567890123456789012",
      reference: "REF001",
      cliente: "João Silva Santos",
    },
    {
      id: "2",
      date: "2024-06-16T10:15:00",
      method: "Cartão",
      amount: "R$ 89,90",
      status: "Pago",
      document: "maria.santos@gmail.com",
      end2end: "E98765432109876543210987654321098",
      reference: "REF002",
      cliente: "Maria Santos Oliveira",
    },
    {
      id: "3",
      date: "2024-06-15T16:45:00",
      method: "PIX",
      amount: "R$ 1.250,50",
      status: "Recusado",
      document: "carlos.oliveira@hotmail.com",
      end2end: "E11111111112222222223333333334444",
      reference: "REF003",
      cliente: "Carlos Oliveira Lima",
    },
    {
      id: "4",
      date: "2024-06-15T09:20:00",
      method: "Boleto",
      amount: "R$ 450,75",
      status: "Pendente",
      document: "ana.costa@yahoo.com",
      end2end: "E55555555556666666667777777778888",
      reference: "REF004",
      cliente: "Ana Costa Ferreira",
    },
    {
      id: "5",
      date: "2024-06-14T13:00:00",
      method: "PIX",
      amount: "R$ 75,25",
      status: "Pago",
      document: "pedro.almeida@outlook.com",
      end2end: "E99999999990000000001111111112222",
      reference: "REF005",
      cliente: "Pedro Almeida Rocha",
    },
    {
      id: "6",
      date: "2024-06-13T11:30:00",
      method: "Cartão",
      amount: "R$ 320,15",
      status: "Pago",
      document: "lucia.ferreira@gmail.com",
      end2end: "E33333333334444444445555555556666",
      reference: "REF006",
      cliente: "Lúcia Ferreira Costa",
    },
    {
      id: "7",
      date: "2024-06-12T15:45:00",
      method: "PIX",
      amount: "R$ 890,00",
      status: "Pago",
      document: "ricardo.mendes@hotmail.com",
      end2end: "E77777777778888888889999999990000",
      reference: "REF007",
      cliente: "Ricardo Mendes Silva",
    },
    {
      id: "8",
      date: "2024-06-11T08:20:00",
      method: "Cartão",
      amount: "R$ 156,80",
      status: "Pago",
      document: "fernanda.lima@yahoo.com",
      end2end: "E12121212123434343456565656567878",
      reference: "REF008",
      cliente: "Fernanda Lima Souza",
    },
    {
      id: "9",
      date: "2024-06-10T17:10:00",
      method: "Boleto",
      amount: "R$ 2.100,50",
      status: "Pendente",
      document: "gabriel.rodrigues@outlook.com",
      end2end: "E90909090912121212134343434356565",
      reference: "REF009",
      cliente: "Gabriel Rodrigues Pereira",
    },
    {
      id: "10",
      date: "2024-06-09T12:00:00",
      method: "PIX",
      amount: "R$ 45,75",
      status: "Reembolsado",
      document: "camila.barbosa@gmail.com",
      end2end: "E65656565678787878909090909012121",
      reference: "REF010",
      cliente: "Camila Barbosa Santos",
    }
  ];

  const {
    statusFilter,
    setStatusFilter,
    methodFilter,
    setMethodFilter,
    parcelasFilter,
    setParcelasFilter,
    searchTerm,
    setSearchTerm,
    filteredTransactions,
  } = useTransactionFilters(transactions);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-8xl mx-auto p-6">
        {/* Header */}
        <div className="mb-2">
          <h1 className="text-3xl font-bold text-gray-900">Busca de Transações</h1>
        </div>


        {/* Single Combined Card */}
        <Card className="bg-white border-gray-200 shadow-lg">
          <CardContent className="p-8">
            <TransactionFilters
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              methodFilter={methodFilter}
              setMethodFilter={setMethodFilter}
              parcelasFilter={parcelasFilter}
              setParcelasFilter={setParcelasFilter}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            <TransactionTable transactions={filteredTransactions} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Transactions;