import { useState } from "react";
import { Filter, FileText, Settings, CreditCard, Shield, Ban, Search, DollarSign, LogOut, FileCheck, EyeIcon, EyeOffIcon, Webhook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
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
import { FinancialReserveDialog } from "@/components/companies/FinancialReserveDialog";
import { PaymentRulesDialog } from "@/components/companies/PaymentRulesDialog";
import { WebhookDialog } from "@/components/companies/WebhookDialog";

interface Company {
  id: string;
  razaoSocial: string;
  cnpj: string;
  totalVendas: number;
  saldo: number;
  status: "Ativa" | "Inativa";
  dataCriacao: string;
  usuario: string;
  empresa: string;
  descricao?: string;
}

const mockCompanies: Company[] = [
  {
    id: "1",
    razaoSocial: "PALOMA ROBERTA PORTO COSTA 61822492343",
    cnpj: "47.651.065/0001-60",
    totalVendas: 0,
    saldo: 0,
    status: "Ativa",
    dataCriacao: "15/07/2025 às 21:00",
    usuario: "#16883",
    empresa: "#11020",
    descricao: "",
  },
  {
    id: "2",
    razaoSocial: "SAGNA CORRETORA DE SEGUROS E SERVIÇOS...",
    cnpj: "49.129.808/0001-48",
    totalVendas: 0,
    saldo: 0,
    status: "Ativa",
    dataCriacao: "15/07/2025 às 20:36",
    usuario: "#16883",
    empresa: "#11020",
    descricao: "",
  },
  {
    id: "3",
    razaoSocial: "PALOMA ROBERTA PORTO COSTA 61822492343",
    cnpj: "47.651.065/0001-60",
    totalVendas: 91.62,
    saldo: 85.04,
    status: "Ativa",
    dataCriacao: "15/07/2025 às 19:57",
    usuario: "#16883",
    empresa: "#11020",
    descricao: "",
  },
  {
    id: "4",
    razaoSocial: "ESTELA SANTANA ZONTA 47130526807",
    cnpj: "44.310.737/0001-17",
    totalVendas: 1052.20,
    saldo: 0,
    status: "Ativa",
    dataCriacao: "15/07/2025 às 13:21",
    usuario: "#16883",
    empresa: "#11020",
    descricao: "",
  },
  {
    id: "5",
    razaoSocial: "59.031.640 DAVID LUCA DE JESUS AQUINO",
    cnpj: "59.031.640/0001-01",
    totalVendas: 0,
    saldo: 0,
    status: "Ativa",
    dataCriacao: "14/07/2025 às 23:11",
    usuario: "#16883",
    empresa: "#11020",
    descricao: "",
  },
  {
    id: "6",
    razaoSocial: "48.885.467 CARLOS MOREIRA SOARES",
    cnpj: "48.885.467/0001-92",
    totalVendas: 2368.31,
    saldo: 0,
    status: "Ativa",
    dataCriacao: "14/07/2025 às 18:48",
    usuario: "#16883",
    empresa: "#11020",
    descricao: "",
  },
  {
    id: "7",
    razaoSocial: "61.527.565 HERVAL DE PAULA BASTOS",
    cnpj: "61.527.565/0001-16",
    totalVendas: 0,
    saldo: 0,
    status: "Ativa",
    dataCriacao: "14/07/2025 às 16:48",
    usuario: "#16883",
    empresa: "#11020",
    descricao: "",
  },
  {
    id: "8",
    razaoSocial: "58.229.265 IGOR FERNANDO DE OLIVEIRA",
    cnpj: "58.229.265/0001-46",
    totalVendas: 0,
    saldo: 0,
    status: "Ativa",
    dataCriacao: "14/07/2025 às 13:30",
    usuario: "#16883",
    empresa: "#11020",
    descricao: "",
  },
];

function CompanyDetailsModal({ company }: { company: Company }) {
  const [description, setDescription] = useState(company.descricao || "");
  const [isFinancialReserveOpen, setIsFinancialReserveOpen] = useState(false);
  const [isPaymentRulesOpen, setIsPaymentRulesOpen] = useState(false);
  const [isWebhookOpen, setIsWebhookOpen] = useState(false);

  const getInitials = (name: string) => {
    const words = name.split(" ");
    return words.length >= 2 
      ? (words[0][0] + words[1][0]).toUpperCase()
      : name.substring(0, 2).toUpperCase();
  };

  const handleAction = (action: string) => {
    console.log(`Ação ${action} executada para empresa ${company.razaoSocial}`);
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
              {getInitials(company.razaoSocial)}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-sm truncate">{company.razaoSocial}</h3>
            <p className="text-xs text-gray-500">{company.cnpj}</p>
            <p className="text-xs text-gray-500">
              Usuário {company.usuario} • Empresa {company.empresa}
            </p>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="border-gray-200 hover:bg-gray-50">
                Ações
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white border-gray-200">
              <DropdownMenuItem 
                className="text-gray-900 hover:bg-gray-50 text-sm flex items-center gap-2 cursor-pointer"
                onClick={() => setIsFinancialReserveOpen(true)}
              >
                <DollarSign className="h-4 w-4 text-gray-600" />
                Reserva Financeira Customizada
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-900 hover:bg-gray-50 text-sm flex items-center gap-2">
                <LogOut className="h-4 w-4 text-gray-600" />
                Desconectar usuário
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-gray-900 hover:bg-gray-50 text-sm flex items-center gap-2 cursor-pointer"
                onClick={() => setIsPaymentRulesOpen(true)}
              >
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
              onClick={() => setIsWebhookOpen(true)}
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
          <span>R$ {company.totalVendas.toFixed(2)}</span>
          <span>R$ {company.saldo.toFixed(2)}</span>
        </div>
      </div>

      <FinancialReserveDialog
        open={isFinancialReserveOpen}
        onOpenChange={setIsFinancialReserveOpen}
        company={{
          id: company.id,
          razaoSocial: company.razaoSocial,
          cnpj: company.cnpj
        }}
      />

      <PaymentRulesDialog
        open={isPaymentRulesOpen}
        onOpenChange={setIsPaymentRulesOpen}
        company={{
          id: company.id,
          razaoSocial: company.razaoSocial,
          cnpj: company.cnpj
        }}
      />

      <WebhookDialog
        open={isWebhookOpen}
        onOpenChange={setIsWebhookOpen}
        company={{
          id: company.id,
          razaoSocial: company.razaoSocial,
          cnpj: company.cnpj
        }}
      />
    </DialogContent>
  );
}

export default function AllCompanies() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [pixAcquirerFilter, setPixAcquirerFilter] = useState("all");
  const [cardAcquirerFilter, setCardAcquirerFilter] = useState("all");
  const [boletoAcquirerFilter, setBoletoAcquirerFilter] = useState("all");
  const [userTypeFilter, setUserTypeFilter] = useState("all");
  const [showValues, setShowValues] = useState(true);

  const getInitials = (name: string) => {
    const words = name.split(" ");
    return words.length >= 2 
      ? (words[0][0] + words[1][0]).toUpperCase()
      : name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Todas as Empresas</h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-gray-600 font-medium">
              Gerencie todas as <span className="text-green-600 font-semibold">281 empresas</span> do seu gateway
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowValues(!showValues)}
            className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300"
          >
            {showValues ? (
              <EyeIcon className="h-5 w-5 text-gray-700" />
            ) : (
              <EyeOffIcon className="h-5 w-5 text-gray-500" />
            )}
          </Button>
          
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <FileText className="h-4 w-4 mr-2" />
            Gerar Relatório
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
                placeholder="Buscar por razão social, CNPJ ou empresa..."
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
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {statusFilter === "all" ? "Status" : statusFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="Ativa">Ativa</SelectItem>
                  <SelectItem value="Inativa">Inativa</SelectItem>
                  <SelectItem value="Bloqueada">Bloqueada</SelectItem>
                </SelectContent>
              </Select>

              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-[160px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {dateFilter === "all" ? "Data criação" : dateFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as datas</SelectItem>
                  <SelectItem value="hoje">Hoje</SelectItem>
                  <SelectItem value="7dias">Últimos 7 dias</SelectItem>
                  <SelectItem value="30dias">Últimos 30 dias</SelectItem>
                  <SelectItem value="90dias">Últimos 90 dias</SelectItem>
                </SelectContent>
              </Select>

              <Select value={pixAcquirerFilter} onValueChange={setPixAcquirerFilter}>
                <SelectTrigger className="w-[170px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {pixAcquirerFilter === "all" ? "Adquirentes PIX" : pixAcquirerFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas adquirentes</SelectItem>
                  <SelectItem value="plugadas">PIX Plugadas</SelectItem>
                  <SelectItem value="nao-plugadas">PIX Não Plugadas</SelectItem>
                </SelectContent>
              </Select>

              <Select value={cardAcquirerFilter} onValueChange={setCardAcquirerFilter}>
                <SelectTrigger className="w-[170px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {cardAcquirerFilter === "all" ? "Adquirentes Cartão" : cardAcquirerFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas adquirentes</SelectItem>
                  <SelectItem value="plugadas">Cartão Plugadas</SelectItem>
                  <SelectItem value="nao-plugadas">Cartão Não Plugadas</SelectItem>
                </SelectContent>
              </Select>

              <Select value={boletoAcquirerFilter} onValueChange={setBoletoAcquirerFilter}>
                <SelectTrigger className="w-[170px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {boletoAcquirerFilter === "all" ? "Adquirentes Boleto" : boletoAcquirerFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas adquirentes</SelectItem>
                  <SelectItem value="plugadas">Boleto Plugadas</SelectItem>
                  <SelectItem value="nao-plugadas">Boleto Não Plugadas</SelectItem>
                </SelectContent>
              </Select>

              <Select value={userTypeFilter} onValueChange={setUserTypeFilter}>
                <SelectTrigger className="w-[150px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {userTypeFilter === "all" ? "Tipo Usuário" : userTypeFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos usuários</SelectItem>
                  <SelectItem value="positivos">Usuários Positivos</SelectItem>
                  <SelectItem value="negativos">Usuários Negativos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Table */}
          <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-white mt-6">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 hover:bg-gray-50 border-gray-200">
                  <TableHead className="text-gray-700 font-medium text-sm w-[30%]">EMPRESA</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[15%]">STATUS</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[20%]">DATA DA CRIAÇÃO</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[17.5%]">TOTAL VENDAS</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[17.5%]">SALDO</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockCompanies.map((company) => (
                  <Dialog key={company.id}>
                    <DialogTrigger asChild>
                      <TableRow className="border-gray-100 hover:bg-gray-50 cursor-pointer">
                        <TableCell className="py-4 w-[30%]">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8 bg-green-600">
                              <AvatarFallback className="bg-green-600 text-white text-xs font-semibold">
                                {getInitials(company.razaoSocial)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-gray-900 text-sm truncate">{company.razaoSocial}</p>
                              <p className="text-xs text-gray-500">{company.cnpj}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 w-[15%]">
                          <Badge className="bg-green-100 text-green-700 border-green-200 text-xs font-medium">
                            {company.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-4 w-[20%]">
                          <div className="text-gray-900 text-sm font-medium">
                            {company.dataCriacao}
                          </div>
                        </TableCell>
                        <TableCell className="py-4 w-[17.5%]">
                          <div className="text-gray-900 font-medium text-sm">
                            {showValues ? `R$ ${company.totalVendas.toFixed(2)}` : '••••••••'}
                          </div>
                        </TableCell>
                        <TableCell className="py-4 w-[17.5%]">
                          <div className="text-gray-900 font-medium text-sm">
                            {showValues ? `R$ ${company.saldo.toFixed(2)}` : '••••••••'}
                          </div>
                        </TableCell>
                      </TableRow>
                    </DialogTrigger>
                    <CompanyDetailsModal company={company} />
                  </Dialog>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </Card>
    </div>
  );
}