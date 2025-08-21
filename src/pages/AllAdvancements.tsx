import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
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
import { 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Clock, 
  EyeIcon, 
  EyeOffIcon,
  Building2,
  DollarSign,
  Calendar as CalendarIcon,
  MapPin,
  Settings,
  CreditCard,
  FileText,
  Shield,
  Ban,
  LogOut,
  FileCheck,
  Webhook
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import type { DateRange } from "react-day-picker";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { FinancialReserveDialog } from "@/components/companies/FinancialReserveDialog";
import { PaymentRulesDialog } from "@/components/companies/PaymentRulesDialog";
import { WebhookDialog } from "@/components/companies/WebhookDialog";

interface Company {
  id: string;
  razaoSocial: string;
  cnpj: string;
  totalVendas: number;
  saldo: number;
  status: "ativo" | "inativo" | "bloqueado";
  dataCriacao: string;
  usuario: string;
  empresa: string;
  descricao?: string;
}

interface Advancement {
  id: string;
  empresa: string;
  cnpj: string;
  valor: number;
  status: "em_analise" | "aprovado" | "recusado";
  dataCriacao: string;
  observacoes?: string;
  prazoVencimento: string;
  taxaJuros: number;
}

const mockAdvancements: Advancement[] = [
  {
    id: "1",
    empresa: "PALOMA ROBERTA PORTO COSTA",
    cnpj: "47.651.065/0001-60",
    valor: 25000.00,
    status: "em_analise",
    dataCriacao: "2025-01-30 14:32:15",
    observacoes: "Antecipação para capital de giro",
    prazoVencimento: "2025-02-15",
    taxaJuros: 2.5
  },
  {
    id: "2", 
    empresa: "SAGNA CORRETORA DE SEGUROS",
    cnpj: "49.129.808/0001-48",
    valor: 15000.00,
    status: "em_analise",
    dataCriacao: "2025-01-30 12:15:30",
    prazoVencimento: "2025-02-20",
    taxaJuros: 2.8
  },
  {
    id: "3",
    empresa: "ESTELA SANTANA ZONTA",
    cnpj: "44.310.737/0001-17", 
    valor: 40000.00,
    status: "aprovado",
    dataCriacao: "2025-01-29 16:45:22",
    prazoVencimento: "2025-02-10",
    taxaJuros: 2.3
  },
  {
    id: "4",
    empresa: "DAVID LUCA DE JESUS AQUINO",
    cnpj: "59.031.640/0001-01",
    valor: 8500.00,
    status: "recusado",
    dataCriacao: "2025-01-29 09:20:10",
    observacoes: "Score de crédito insuficiente",
    prazoVencimento: "2025-02-25",
    taxaJuros: 3.2
  },
  {
    id: "5",
    empresa: "CARLOS MOREIRA SOARES",
    cnpj: "48.885.467/0001-92",
    valor: 18000.00,
    status: "em_analise",
    dataCriacao: "2025-01-28 11:30:45",
    prazoVencimento: "2025-02-18",
    taxaJuros: 2.7
  }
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

function AdvancementDetailsDialog({ advancement }: { advancement: Advancement }) {
  const { toast } = useToast();
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);

  const handleApprove = () => {
    toast({
      title: "Antecipação aprovada!",
      description: `Antecipação de ${formatCurrency(advancement.valor)} para ${advancement.empresa} foi aprovada.`,
    });
  };

  const handleReject = () => {
    toast({
      title: "Antecipação recusada!",
      description: `Antecipação de ${formatCurrency(advancement.valor)} para ${advancement.empresa} foi recusada.`,
      variant: "destructive",
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  // Create mock company data from advancement
  const mockCompany: Company = {
    id: advancement.id,
    razaoSocial: advancement.empresa,
    cnpj: advancement.cnpj,
    totalVendas: Math.random() * 100000,
    saldo: advancement.valor + Math.random() * 50000,
    status: "ativo",
    dataCriacao: advancement.dataCriacao,
    usuario: "123",
    empresa: "456",
    descricao: `Empresa responsável pela antecipação de ${formatCurrency(advancement.valor)}`
  };

  return (
    <DialogContent className="max-w-lg bg-white border-gray-200">
      <DialogHeader>
        <div className="flex items-center justify-between">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Detalhes da Antecipação
          </DialogTitle>
          <Dialog open={isCompanyModalOpen} onOpenChange={setIsCompanyModalOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline"
                size="sm"
                className="border-black text-black hover:bg-black hover:text-white gap-2"
              >
                <Settings className="w-4 h-4" />
                Gerenciar
              </Button>
            </DialogTrigger>
            <CompanyDetailsModal company={mockCompany} />
          </Dialog>
        </div>
      </DialogHeader>

      <div className="space-y-4 py-4">
        {/* Company Info */}
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
            <Building2 className="w-4 h-4 text-teal-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 text-sm">{advancement.empresa}</p>
            <p className="text-xs text-gray-500">{advancement.cnpj}</p>
          </div>
        </div>

        {/* Status and Value */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Status</span>
            <div className="mt-1">
              {advancement.status === "em_analise" && (
                <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 pointer-events-none whitespace-nowrap">
                  <Clock className="w-3 h-3 mr-1" />
                  Em Análise
                </Badge>
              )}
              {advancement.status === "aprovado" && (
                <Badge className="bg-green-100 text-green-800 border-green-200 pointer-events-none">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Aprovado
                </Badge>
              )}
              {advancement.status === "recusado" && (
                <Badge className="bg-red-100 text-red-800 border-red-200 pointer-events-none">
                  <XCircle className="w-3 h-3 mr-1" />
                  Recusado
                </Badge>
              )}
            </div>
          </div>
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Valor Solicitado</span>
            <div className="mt-1 text-lg font-bold text-gray-900">
              {formatCurrency(advancement.valor)}
            </div>
          </div>
        </div>

        {/* Advancement Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Data de Criação</span>
            <div className="mt-1 text-gray-900">{new Date(advancement.dataCriacao).toLocaleDateString('pt-BR')}</div>
            <span className="text-xs text-gray-500">{new Date(advancement.dataCriacao).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Prazo de Vencimento</span>
            <div className="mt-1 text-gray-900">{new Date(advancement.prazoVencimento).toLocaleDateString('pt-BR')}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Taxa de Juros</span>
            <div className="mt-1 text-gray-900">{advancement.taxaJuros}% a.m.</div>
          </div>
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Tipo de Antecipação</span>
            <div className="mt-1 text-gray-900">Capital de Giro</div>
          </div>
        </div>

        {advancement.observacoes && advancement.status !== "em_analise" && (
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Observações</span>
            <div className="mt-1 text-gray-900 text-sm p-2 bg-gray-50 rounded">
              {advancement.observacoes}
            </div>
          </div>
        )}

        {advancement.status === "em_analise" && (
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={handleReject}
              className="flex-1 border-red-300 text-red-700 hover:bg-red-50 gap-2"
            >
              <XCircle className="w-4 h-4" />
              Recusar Antecipação
            </Button>
            <Button 
              onClick={handleApprove}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Aprovar Antecipação
            </Button>
          </div>
        )}
      </div>
    </DialogContent>
  );
}

const AllAdvancements = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [transferFilter, setTransferFilter] = useState("all");
  const [baasFilter, setBaasFilter] = useState("all");
  const [createDateRange, setCreateDateRange] = useState<DateRange | undefined>();
  const [showValues, setShowValues] = useState(true);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "em_analise":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 pointer-events-none whitespace-nowrap">
            <Clock className="w-3 h-3 mr-1" />
            Em Análise
          </Badge>
        );
      case "aprovado":
        return (
          <Badge className="bg-green-100 text-green-800 border-green-200 pointer-events-none">
            <CheckCircle className="w-3 h-3 mr-1" />
            Aprovado
          </Badge>
        );
      case "recusado":
        return (
          <Badge className="bg-red-100 text-red-800 border-red-200 pointer-events-none">
            <XCircle className="w-3 h-3 mr-1" />
            Recusado
          </Badge>
        );
      default:
        return <Badge variant="secondary" className="pointer-events-none">{status}</Badge>;
    }
  };

  const pendingCount = mockAdvancements.filter(a => a.status === "em_analise").length;
  const totalValue = mockAdvancements.reduce((sum, a) => sum + a.valor, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Todas as Antecipações</h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-gray-600 font-medium">
              Acompanhe e gerencie todas as antecipações solicitadas • {pendingCount} em análise
            </p>
          </div>
        </div>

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
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total de Antecipações</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {showValues ? formatCurrency(totalValue) : '••••••••'}
            </div>
            <p className="text-xs text-gray-500 mt-1">{mockAdvancements.length} solicitações</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Em Análise</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
            <p className="text-xs text-gray-500 mt-1">Aguardando análise</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Aprovadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {mockAdvancements.filter(a => a.status === "aprovado").length}
            </div>
            <p className="text-xs text-gray-500 mt-1">Liberadas</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Recusadas</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {mockAdvancements.filter(a => a.status === "recusado").length}
            </div>
            <p className="text-xs text-gray-500 mt-1">Negadas</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">Solicitações de Antecipação</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="space-y-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar por empresa ou CNPJ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full bg-white border-gray-200 text-gray-900 h-10"
              />
            </div>
            
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-600 font-medium">Filtros:</span>
              </div>
              
              <Select value={transferFilter} onValueChange={setTransferFilter}>
                <SelectTrigger className="w-[140px] bg-white border-gray-200 text-gray-900">
                  <SelectValue placeholder="Transferência" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Transferência</SelectItem>
                  <SelectItem value="pix">PIX</SelectItem>
                  <SelectItem value="ted">TED</SelectItem>
                  <SelectItem value="doc">DOC</SelectItem>
                </SelectContent>
              </Select>

              <Select value={baasFilter} onValueChange={setBaasFilter}>
                <SelectTrigger className="w-[120px] bg-white border-gray-200 text-gray-900">
                  <SelectValue placeholder="BaaS (0)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">BaaS (0)</SelectItem>
                  <SelectItem value="treeal">TREEAL</SelectItem>
                  <SelectItem value="stone">Stone</SelectItem>
                  <SelectItem value="outros">Outros</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[120px] bg-white border-gray-200 text-gray-900">
                  <SelectValue placeholder="Status (0)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Status (0)</SelectItem>
                  <SelectItem value="em_analise">Em Análise</SelectItem>
                  <SelectItem value="aprovado">Aprovado</SelectItem>
                  <SelectItem value="recusado">Recusado</SelectItem>
                </SelectContent>
              </Select>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-[180px] justify-start text-left font-normal bg-white border-gray-200 text-gray-900",
                      !createDateRange?.from && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {createDateRange?.from ? (
                      createDateRange?.to ? (
                        `${format(createDateRange.from, "dd/MM/yyyy")} - ${format(createDateRange.to, "dd/MM/yyyy")}`
                      ) : (
                        format(createDateRange.from, "dd/MM/yyyy")
                      )
                    ) : (
                      "Data de Criação"
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-white border-gray-200 z-50" align="start">
                  <div className="p-3">
                    <Calendar
                      mode="range"
                      selected={createDateRange}
                      onSelect={setCreateDateRange}
                      initialFocus
                      className={cn("pointer-events-auto")}
                    />
                    <div className="pt-3 border-t border-gray-200 mt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCreateDateRange(undefined)}
                        className="w-full"
                      >
                        Limpar datas
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

            </div>
          </div>

          {/* Table */}
          <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-white">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 hover:bg-gray-50 border-gray-200">
                  <TableHead className="text-gray-700 font-medium text-sm">EMPRESA</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm">VALOR</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm">STATUS</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm">DATA CRIAÇÃO</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockAdvancements.map((advancement) => (
                  <Dialog key={advancement.id}>
                    <DialogTrigger asChild>
                      <TableRow className="border-gray-100 hover:bg-gray-50 cursor-pointer">
                        <TableCell className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                              <Building2 className="w-4 h-4 text-teal-600" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-gray-900 text-sm truncate">{advancement.empresa}</p>
                              <p className="text-xs text-gray-500">{advancement.cnpj}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="text-gray-900 font-medium text-sm">
                            {showValues ? formatCurrency(advancement.valor) : '••••••••'}
                          </div>
                        </TableCell>
                        <TableCell className="py-4">
                          {getStatusBadge(advancement.status)}
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="text-gray-900 text-sm">
                            {new Date(advancement.dataCriacao).toLocaleDateString('pt-BR')}
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(advancement.dataCriacao).toLocaleTimeString('pt-BR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </div>
                        </TableCell>
                      </TableRow>
                    </DialogTrigger>
                    <AdvancementDetailsDialog advancement={advancement} />
                  </Dialog>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AllAdvancements;