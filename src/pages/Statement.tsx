import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { ArrowUpCircle, ArrowDownCircle, Filter, TrendingUp, TrendingDown, Eye, Calendar as CalendarIcon, RefreshCw, Download, Search, MoreVertical, Receipt, Undo2 } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { DateRange } from "react-day-picker";
import { toast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import ExportDialog from "@/components/ExportDialog";

const Statement = () => {
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [methodFilter, setMethodFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [dateRangeFilter, setDateRangeFilter] = useState("maximo");
  const navigate = useNavigate();
  const [exportDialogOpen, setExportDialogOpen] = useState(false);

  const transactions = [
    {
      id: "1",
      date: "2024-03-20T10:30:00",
      type: "cash_out",
      description: "Saque efetuado",
      client: "ELYSIUM DIGITAL LTDA",
      amount: "-R$ 13.249,02",
      status: "Aprovado",
    },
    {
      id: "2",
      date: "2024-03-19T14:15:00",
      type: "cash_out",
      description: "Saque efetuado",
      client: "Erick Manoel Castro de Oliveira Tavares",
      amount: "-R$ 119,42",
      status: "Aprovado",
    },
    {
      id: "3",
      date: "2024-03-18T09:45:00",
      type: "cash_out",
      description: "Saque efetuado",
      client: "Fanthine Da Silva Lopes Pereira",
      amount: "-R$ 127,46",
      status: "Aprovado",
    },
    {
      id: "4",
      date: "2024-03-17T16:20:00",
      type: "pending",
      description: "Aguardando pagamento",
      client: "Pagamento pendente",
      amount: "R$ 2.417,73",
      status: "Pendente",
    },
    {
      id: "5",
      date: "2024-03-16T11:10:00",
      type: "cash_in",
      description: "Transferência recebida",
      client: "HW PLATAFORMA DE PAGAMENTOS LTDA",
      amount: "R$ 4.699,87",
      status: "Aprovado",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Aprovado":
        return "text-green-600";
      case "Pendente":
        return "text-yellow-600";
      case "Processando":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "cash_out":
        return (
          <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
            <TrendingDown className="w-4 h-4 text-red-600" />
          </div>
        );
      case "cash_in":
        return (
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-green-600" />
          </div>
        );
      case "pending":
        return (
          <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
            <ArrowUpCircle className="w-4 h-4 text-yellow-600" />
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
            <ArrowUpCircle className="w-4 h-4 text-gray-600" />
          </div>
        );
    }
  };

  const getAmountColor = (amount: string) => {
    return amount.startsWith("-") ? "text-red-600" : "text-green-600";
  };

  const formatAmount = (amount: string) => {
    // Remove R$ and extract the numeric value
    const cleanAmount = amount.replace('R$', '').trim();
    const isNegative = cleanAmount.startsWith('-');
    const numericAmount = cleanAmount.replace('-', '').replace(',', '.');
    const value = parseFloat(numericAmount);
    const prefix = isNegative ? '-R$ ' : 'R$ ';
    
    return {
      main: `${prefix}${Math.floor(value)}`,
      cents: `,${(value % 1).toFixed(2).split('.')[1]}`
    };
  };

  const handleViewDetails = (transactionId: string) => {
    navigate(`/transactions/${transactionId}`);
  };

  const handleViewReceipt = (transactionId: string) => {
    navigate(`/transactions/${transactionId}`);
  };

  const handleRefund = (transactionId: string) => {
    toast({
      title: "Estorno solicitado",
      description: `Estorno da transação ${transactionId} foi solicitado`,
    });
  };

  const handleDateRangeSelect = (range: DateRange | undefined) => {
    setDateRange(range);
    if (range?.from && range?.to) {
      setDateRangeFilter("personalizado");
    }
  };

  const handleRefresh = () => {
    // Simulate refresh action
    toast({
      title: "Extrato atualizado",
      description: "Os dados foram atualizados com sucesso.",
    });
  };

  const handleExport = () => {
    setExportDialogOpen(true);
  };

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesType =
      typeFilter === "all" || transaction.type === typeFilter;
    const matchesStatus =
      statusFilter === "all" || transaction.status === statusFilter;
    const matchesSearch = 
      searchTerm === "" ||
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.amount.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            Extrato
          </h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            <p className="text-gray-600">Histórico de transações</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Select value={dateRangeFilter} onValueChange={setDateRangeFilter}>
            <SelectTrigger className="w-[180px] bg-white border-gray-200">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-gray-200 shadow-lg">
              <SelectItem value="hoje">Hoje</SelectItem>
              <SelectItem value="ontem">Ontem</SelectItem>
              <SelectItem value="ultimos7dias">Últimos 7 dias</SelectItem>
              <SelectItem value="mesAtual">Mês atual</SelectItem>
              <SelectItem value="mesAnterior">Mês anterior</SelectItem>
              <SelectItem value="maximo">Máximo</SelectItem>
              <SelectItem value="personalizado">Personalizado</SelectItem>
            </SelectContent>
          </Select>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-[280px] justify-start text-left font-normal bg-white border-gray-200 text-gray-900",
                  !dateRange && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateRange?.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "dd/MM/yyyy")} -{" "}
                      {format(dateRange.to, "dd/MM/yyyy")}
                    </>
                  ) : (
                    format(dateRange.from, "dd/MM/yyyy")
                  )
                ) : (
                  <span>Selecionar período</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-white border border-gray-200 shadow-lg" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={dateRange?.from || new Date()}
                selected={dateRange}
                onSelect={handleDateRangeSelect}
                numberOfMonths={2}
                className="p-3 pointer-events-auto"
              />
            </PopoverContent>
          </Popover>

          <Button
            variant="outline"
            size="icon"
            onClick={handleRefresh}
            className="h-9 w-9 bg-white border-gray-200 hover:bg-gray-50"
            title="Atualizar"
          >
            <RefreshCw className="h-4 w-4 text-gray-600" />
          </Button>

          <Button
            variant="outline"
            onClick={handleExport}
            className="h-9 px-4 bg-white border-gray-200 hover:bg-gray-50 text-gray-700"
          >
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      <Card className="bg-white border border-gray-200">
        <div className="p-6">
          <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full bg-white border-gray-200 text-gray-900 h-10"
              />
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-600">Filtros:</span>
              </div>
              
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {typeFilter === "all" ? "Todos os tipos" : typeFilter === "cash_in" ? "Entrada" : typeFilter === "cash_out" ? "Saída" : "Pendente"}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os tipos</SelectItem>
                  <SelectItem value="cash_in">Entrada</SelectItem>
                  <SelectItem value="cash_out">Saída</SelectItem>
                  <SelectItem value="pending">Pendente</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {statusFilter === "all" ? "Todos os status" : statusFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="Aprovado">Aprovado</SelectItem>
                  <SelectItem value="Processando">Processando</SelectItem>
                  <SelectItem value="Pendente">Pendente</SelectItem>
                  <SelectItem value="Recusado">Recusado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 hover:bg-gray-50 border-gray-200">
                  <TableHead className="text-gray-700 font-medium text-sm">TRANSAÇÃO</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm">DATA</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm text-right">VALOR</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm text-right">AÇÕES</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((transaction) => {
                  const amountFormatted = formatAmount(transaction.amount);
                  return (
                    <TableRow 
                      key={transaction.id} 
                      className="border-gray-100 hover:bg-gray-50"
                    >
                      <TableCell className="py-4">
                        <div className="flex items-center gap-3">
                          {getTypeIcon(transaction.type)}
                          <div>
                            <div className="font-medium text-gray-900 text-sm">
                              {transaction.description}
                            </div>
                            <div className="text-gray-500 text-xs">
                              {transaction.client}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="text-gray-900 text-sm font-medium">
                          {format(new Date(transaction.date), "dd/MM/yyyy", { locale: ptBR })}
                        </div>
                        <div className="text-gray-500 text-xs">
                          {format(new Date(transaction.date), "HH:mm", { locale: ptBR })}
                        </div>
                      </TableCell>
                      <TableCell className="py-4 text-right">
                        <div className={`font-medium text-sm ${getAmountColor(transaction.amount)}`}>
                          {amountFormatted.main}<span className="font-bold">{amountFormatted.cents}</span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4 text-right">
                        <div className="flex justify-end">
                          {transaction.type === "cash_in" ? (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <button
                                  className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                                  title="Ver detalhes"
                                >
                                  <Eye className="w-4 h-4 text-gray-600" />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-white border border-gray-200 shadow-lg">
                                <DropdownMenuItem 
                                  onClick={() => handleViewReceipt(transaction.id)}
                                  className="cursor-pointer flex items-center gap-2 text-gray-700 hover:bg-gray-50"
                                >
                                  <Receipt className="w-4 h-4" />
                                  Ver comprovante
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleRefund(transaction.id)}
                                  className="cursor-pointer flex items-center gap-2 text-gray-700 hover:bg-gray-50"
                                >
                                  <Undo2 className="w-4 h-4" />
                                  Estornar
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          ) : (
                            <button
                              onClick={() => handleViewDetails(transaction.id)}
                              className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                              title="Ver detalhes"
                            >
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      </Card>

      <ExportDialog 
        open={exportDialogOpen} 
        onOpenChange={setExportDialogOpen}
      />
    </div>
  );
};

export default Statement;
