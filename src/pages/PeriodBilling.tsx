import { useState } from "react";
import { Filter, FileText, Search, Calendar, Settings, CreditCard, Shield, Ban, DollarSign, LogOut, FileCheck, EyeIcon, EyeOffIcon, Webhook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { DateRange } from "react-day-picker";

interface BillingData {
  id: string;
  empresa: string;
  cnpj: string;
  pix: number;
  cartaoCredito: number;
  boleto: number;
  total: number;
  status: "Ativa" | "Inativa";
  dataCriacao: string;
  usuario: string;
  empresaId: string;
  descricao?: string;
}

const mockBillingData: BillingData[] = [
  {
    id: "1",
    empresa: "PALOMA ROBERTA PORTO COSTA 61822492343",
    cnpj: "47.651.065/0001-60",
    pix: 1250.50,
    cartaoCredito: 3420.80,
    boleto: 890.30,
    total: 5561.60,
    status: "Ativa",
    dataCriacao: "15/07/2025 às 21:00",
    usuario: "#16883",
    empresaId: "#11020",
    descricao: "",
  },
  {
    id: "2",
    empresa: "SAGNA CORRETORA DE SEGUROS E SERVIÇOS...",
    cnpj: "49.129.808/0001-48",
    pix: 2100.00,
    cartaoCredito: 1580.90,
    boleto: 750.20,
    total: 4431.10,
    status: "Ativa",
    dataCriacao: "15/07/2025 às 20:36",
    usuario: "#16883",
    empresaId: "#11020",
    descricao: "",
  },
  {
    id: "3",
    empresa: "ESTELA SANTANA ZONTA 47130526807",
    cnpj: "44.310.737/0001-17",
    pix: 980.40,
    cartaoCredito: 2250.60,
    boleto: 1120.80,
    total: 4351.80,
    status: "Ativa",
    dataCriacao: "15/07/2025 às 19:57",
    usuario: "#16883",
    empresaId: "#11020",
    descricao: "",
  },
  {
    id: "4",
    empresa: "59.031.640 DAVID LUCA DE JESUS AQUINO",
    cnpj: "59.031.640/0001-01",
    pix: 670.30,
    cartaoCredito: 1890.50,
    boleto: 450.90,
    total: 3011.70,
    status: "Ativa",
    dataCriacao: "14/07/2025 às 23:11",
    usuario: "#16883",
    empresaId: "#11020",
    descricao: "",
  },
  {
    id: "5",
    empresa: "48.885.467 CARLOS MOREIRA SOARES",
    cnpj: "48.885.467/0001-92",
    pix: 1850.70,
    cartaoCredito: 980.20,
    boleto: 1200.40,
    total: 4031.30,
    status: "Ativa",
    dataCriacao: "14/07/2025 às 18:48",
    usuario: "#16883",
    empresaId: "#11020",
    descricao: "",
  },
];

function CompanyDetailsModal({ company }: { company: BillingData }) {
  const [description, setDescription] = useState(company.descricao || "");

  const getInitials = (name: string) => {
    const words = name.split(" ");
    return words.length >= 2 
      ? (words[0][0] + words[1][0]).toUpperCase()
      : name.substring(0, 2).toUpperCase();
  };

  const handleAction = (action: string) => {
    console.log(`Ação ${action} executada para empresa ${company.empresa}`);
  };

  return (
    <DialogContent className="max-w-lg bg-white border-gray-200">
      <DialogHeader className="space-y-3">
        <DialogTitle className="text-lg font-semibold text-gray-900">
          Detalhes da Empresa
        </DialogTitle>
        
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 bg-green-600">
            <AvatarFallback className="bg-green-600 text-white font-semibold text-sm">
              {getInitials(company.empresa)}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-sm truncate">{company.empresa}</h3>
            <p className="text-xs text-gray-500">{company.cnpj}</p>
            <p className="text-xs text-gray-500">
              Usuário {company.usuario} • Empresa {company.empresaId}
            </p>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="border-gray-200 hover:bg-gray-50">
                Ações
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white border-gray-200">
              <DropdownMenuItem className="text-gray-900 hover:bg-gray-50 text-sm flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-600" />
                Reserva Financeira Customizada
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-900 hover:bg-gray-50 text-sm flex items-center gap-2">
                <LogOut className="h-4 w-4 text-gray-600" />
                Desconectar usuário
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-900 hover:bg-gray-50 text-sm flex items-center gap-2">
                <FileCheck className="h-4 w-4 text-gray-600" />
                Regras de pagamento customizadas
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </DialogHeader>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-900 mb-1 block">
            Descrição da Empresa
          </label>
          <Textarea
            placeholder="Insira uma descrição para a empresa"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[60px] border-gray-200 text-sm"
          />
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Opções</h4>
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="outline"
              className="h-16 flex-col gap-1 border-gray-200 hover:bg-gray-50 hover:border-green-300 p-2"
              onClick={() => handleAction("alterar-taxas")}
            >
              <CreditCard className="h-4 w-4 text-gray-600" />
              <span className="text-xs text-gray-900 text-center">Alterar Taxas</span>
            </Button>
            
            <Button
              variant="outline"
              className="h-16 flex-col gap-1 border-gray-200 hover:bg-gray-50 hover:border-green-300 p-2"
              onClick={() => handleAction("alterar-permissoes")}
            >
              <FileText className="h-4 w-4 text-gray-600" />
              <span className="text-xs text-gray-900 text-center">Alterar Permissões</span>
            </Button>
            
            <Button
              variant="outline"
              className="h-16 flex-col gap-1 border-gray-200 hover:bg-gray-50 hover:border-green-300 p-2"
              onClick={() => handleAction("fazer-login")}
            >
              <Shield className="h-4 w-4 text-gray-600" />
              <span className="text-xs text-gray-900 text-center">Fazer Login</span>
            </Button>
            
            <Button
              variant="outline"
              className="h-16 flex-col gap-1 border-gray-200 hover:bg-gray-50 hover:border-green-300 p-2"
              onClick={() => handleAction("webhooks")}
            >
              <Webhook className="h-4 w-4 text-gray-600" />
              <span className="text-xs text-gray-900 text-center">Webhooks</span>
            </Button>
            
            <Button
              variant="outline"
              className="h-16 flex-col gap-1 border-gray-200 hover:bg-gray-50 hover:border-green-300 p-2"
              onClick={() => handleAction("adquirentes-customizadas")}
            >
              <Settings className="h-4 w-4 text-gray-600" />
              <span className="text-xs text-gray-900 text-center leading-tight px-1">
                Adquirentes<br />Customizadas
              </span>
            </Button>
            
            <Button
              variant="outline"
              className="h-16 flex-col gap-1 border-gray-200 hover:bg-red-50 hover:border-red-300 p-2"
              onClick={() => handleAction("bloquear")}
            >
              <Ban className="h-4 w-4 text-red-600" />
              <span className="text-xs text-red-600 text-center">Bloquear</span>
            </Button>
          </div>
        </div>

        <div className="flex justify-between text-xs text-gray-600 pt-3 border-t border-gray-200">
          <span>R$ {company.total.toFixed(2)}</span>
          <span>Status: {company.status}</span>
        </div>
      </div>
    </DialogContent>
  );
}

export default function PeriodBilling() {
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [periodFilter, setPeriodFilter] = useState("all");
  const [selectedCompany, setSelectedCompany] = useState<BillingData | null>(null);
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const filteredData = mockBillingData.filter((item) =>
    item.empresa.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCompanyClick = (company: BillingData) => {
    setSelectedCompany(company);
    setIsCompanyModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Faturamento por Período</h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-gray-600 font-medium">
              Acompanhe o faturamento de <span className="text-green-600 font-semibold">todas as empresas</span> por período
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <FileText className="h-4 w-4 mr-2" />
            Exportar Relatório
          </Button>
        </div>
      </div>

      <Card className="bg-white border border-gray-200">
        <div className="p-6">
          {/* Search and Filters */}
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar por empresa..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full bg-white border-gray-200 text-gray-900 h-10"
              />
            </div>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-600 font-medium">Filtros:</span>
              </div>
              
              {/* Date Range Filter */}
              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-[260px] justify-start text-left font-normal bg-white border-gray-200 text-gray-900",
                      !dateRange && "text-muted-foreground"
                    )}
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, "dd/MM/yyyy", { locale: pt })} -{" "}
                          {format(dateRange.to, "dd/MM/yyyy", { locale: pt })}
                        </>
                      ) : (
                        format(dateRange.from, "dd/MM/yyyy", { locale: pt })
                      )
                    ) : (
                      <span>Selecionar período</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    initialFocus
                    mode="range"
                    defaultMonth={dateRange?.from}
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>

              <Select value={periodFilter} onValueChange={setPeriodFilter}>
                <SelectTrigger className="w-[160px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {periodFilter === "all" ? "Período" : periodFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os períodos</SelectItem>
                  <SelectItem value="hoje">Hoje</SelectItem>
                  <SelectItem value="7dias">Últimos 7 dias</SelectItem>
                  <SelectItem value="30dias">Últimos 30 dias</SelectItem>
                  <SelectItem value="90dias">Últimos 90 dias</SelectItem>
                </SelectContent>
              </Select>

              {dateRange && (
                <Button
                  variant="ghost"
                  onClick={() => setDateRange(undefined)}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Limpar período
                </Button>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="border border-gray-200 rounded-lg overflow-hidden mt-8">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="text-gray-700 font-semibold">Empresa</TableHead>
                  <TableHead className="text-gray-700 font-semibold text-right">PIX</TableHead>
                  <TableHead className="text-gray-700 font-semibold text-right">Cartão de Crédito</TableHead>
                  <TableHead className="text-gray-700 font-semibold text-right">Boleto</TableHead>
                  <TableHead className="text-gray-700 font-semibold text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-gray-50">
                    <TableCell 
                      className="font-medium text-gray-900 cursor-pointer hover:text-green-600"
                      onClick={() => handleCompanyClick(item)}
                    >
                      {item.empresa}
                    </TableCell>
                    <TableCell className="text-right text-gray-900 font-semibold">
                      {formatCurrency(item.pix)}
                    </TableCell>
                    <TableCell className="text-right text-gray-900 font-semibold">
                      {formatCurrency(item.cartaoCredito)}
                    </TableCell>
                    <TableCell className="text-right text-gray-900 font-semibold">
                      {formatCurrency(item.boleto)}
                    </TableCell>
                    <TableCell className="text-right text-green-600 font-bold">
                      {formatCurrency(item.total)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredData.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              Nenhuma empresa encontrada para o período selecionado.
            </div>
          )}
        </div>
      </Card>

      {/* Company Details Modal */}
      <Dialog open={isCompanyModalOpen} onOpenChange={setIsCompanyModalOpen}>
        {selectedCompany && <CompanyDetailsModal company={selectedCompany} />}
      </Dialog>
    </div>
  );
}