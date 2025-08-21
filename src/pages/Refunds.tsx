
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Search, Download, ChevronRight, Filter, X, CheckCircle, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const infringementData = [
  {
    id: "1",
    status: "Fechado",
    creationDate: "10/04/2025 - 14:12:05",
    limitDate: "15/04/2025 - 14:12:05",
    value: "R$ 16,90",
    transaction: "E9040088282504091510374194639Z5",
    defenseSubmitted: true,
    defended: true
  },
  {
    id: "2",
    status: "Fechado",
    creationDate: "09/04/2025 - 17:13:06",
    limitDate: "14/04/2025 - 17:13:06",
    value: "R$ 16,90",
    transaction: "E00416968282504091956PrGgjbcy30t",
    defenseSubmitted: true,
    defended: true
  },
  {
    id: "3",
    status: "Fechado",
    creationDate: "09/04/2025 - 17:13:06",
    limitDate: "14/04/2025 - 17:13:06",
    value: "R$ 16,90",
    transaction: "E00416968202504092001EGNO4JKEB3m",
    defenseSubmitted: false,
    defended: false
  },
  {
    id: "4",
    status: "Aberto",
    creationDate: "09/04/2025 - 17:12:06",
    limitDate: "14/04/2025 - 17:12:06",
    value: "R$ 16,90",
    transaction: "E22896431282504091950vUfGN6rRVje",
    defenseSubmitted: false,
    defended: false
  },
  {
    id: "5",
    status: "Fechado",
    creationDate: "09/04/2025 - 17:08:06",
    limitDate: "14/04/2025 - 17:08:06",
    value: "R$ 23,70",
    transaction: "E00416968282504092003V22dKwO9kN",
    defenseSubmitted: true,
    defended: true
  }
];

const Refunds = () => {
  const [filterStatus, setFilterStatus] = useState("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  const truncateTransaction = (transaction: string) => {
    if (transaction.length <= 12) return transaction;
    return `${transaction.slice(0, 6)}...${transaction.slice(-6)}`;
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Código copiado!",
        description: "Código da transação foi copiado para a área de transferência.",
      });
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      
      toast({
        title: "Código copiado!",
        description: "Código da transação foi copiado para a área de transferência.",
      });
    }
  };

  const getFilteredData = () => {
    let filtered = infringementData;
    
    if (filterStatus === "defended") {
      filtered = filtered.filter(item => item.defended);
    } else if (filterStatus === "pending") {
      filtered = filtered.filter(item => !item.defended);
    }

    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.transaction.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.value.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.status.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredData = getFilteredData();

  const getCounts = () => {
    const total = infringementData.length;
    const defended = infringementData.filter(item => item.defended).length;
    const pending = infringementData.filter(item => !item.defended).length;
    
    return { total, defended, pending };
  };

  const counts = getCounts();

  const handleExport = () => {
    try {
      const headers = ["Status", "Data de Criação", "Data Limite", "Valor", "Defesa Enviada", "Defendido", "Transação"];
      const csvContent = [
        headers.join(","),
        ...filteredData.map(item => [
          item.status,
          item.creationDate,
          item.limitDate,
          item.value,
          item.defenseSubmitted ? "Sim" : "Não",
          item.defended ? "Sim" : "Não",
          item.transaction
        ].join(","))
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      
      link.setAttribute("href", url);
      link.setAttribute("download", "relatos_de_infracao.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Relatório exportado",
        description: "O relatório foi exportado com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro ao exportar",
        description: "Não foi possível exportar o relatório. Tente novamente.",
        variant: "destructive",
      });
    }
  };

  const handleViewDetails = (id: string) => {
    navigate(`/infraction/${id}`);
  };

  const applyFilters = () => {
    setIsFilterOpen(false);
    toast({
      title: "Filtros aplicados",
      description: "Os filtros foram aplicados com sucesso.",
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            Relatos de infração
          </h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            <p className="text-gray-600">Gerencie e acompanhe todos os relatos de infração</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Button
            onClick={handleExport}
            className="h-9 px-4 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700"
            variant="outline"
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
                placeholder="Buscar por transação, valor..."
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
              
              <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-9 px-4 bg-white border-gray-200 hover:bg-gray-50 text-gray-700"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Situação
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] bg-white border border-gray-200 shadow-lg">
                  <DialogHeader className="space-y-3">
                    <DialogTitle className="text-lg font-semibold text-gray-900">
                      Filtros avançados
                    </DialogTitle>
                    <p className="text-sm text-gray-600">
                      Refine sua busca utilizando os filtros abaixo
                    </p>
                  </DialogHeader>
                  
                  <div className="space-y-6 py-4">
                    <div className="space-y-4">
                      <label className="text-sm font-medium text-gray-700">Situação</label>
                      
                      <RadioGroup value={filterStatus} onValueChange={setFilterStatus} className="space-y-3">
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="flex items-center space-x-3">
                            <RadioGroupItem value="all" id="all" className="border-gray-400 text-gray-600" />
                            <label htmlFor="all" className="text-sm font-medium text-gray-700 cursor-pointer">
                              Tudo
                            </label>
                          </div>
                          <span className="text-sm text-gray-600 font-semibold bg-gray-100 px-2 py-1 rounded-full">{counts.total}</span>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="flex items-center space-x-3">
                            <RadioGroupItem value="defended" id="defended" className="border-green-400 text-green-600" />
                            <label htmlFor="defended" className="text-sm font-medium text-gray-700 cursor-pointer">
                              Defendido
                            </label>
                          </div>
                          <span className="text-sm text-green-600 font-semibold bg-green-100 px-2 py-1 rounded-full">{counts.defended}</span>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="flex items-center space-x-3">
                            <RadioGroupItem value="pending" id="pending" className="border-yellow-400 text-yellow-600" />
                            <label htmlFor="pending" className="text-sm font-medium text-gray-700 cursor-pointer">
                              Pendente
                            </label>
                          </div>
                          <span className="text-sm text-yellow-600 font-semibold bg-yellow-100 px-2 py-1 rounded-full">{counts.pending}</span>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                  
                  <div className="flex justify-end pt-4">
                    <Button 
                      onClick={applyFilters}
                      className="w-full bg-gray-900 hover:bg-gray-800 text-white gap-2 font-medium"
                    >
                      <Filter className="h-4 w-4" />
                      Aplicar filtros
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 hover:bg-gray-50 border-gray-200">
                  <TableHead className="text-gray-700 font-medium text-sm w-[12%]">STATUS</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[18%]">DATA DE CRIAÇÃO</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[18%]">DATA LIMITE</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[12%]">VALOR</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[12%] text-center">DEFESA ENVIADA</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[10%] text-center">DEFENDIDO</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[15%]">TRANSAÇÃO</TableHead>
                  <TableHead className="text-gray-700 font-medium text-sm w-[8%] text-center">AÇÕES</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((item) => (
                  <TableRow 
                    key={item.id} 
                    className="border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <TableCell className="py-4">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${item.status === 'Fechado' ? 'bg-green-400' : 'bg-yellow-400'}`}></div>
                        <span className={`font-medium text-sm ${item.status === 'Fechado' ? 'text-green-700' : 'text-yellow-700'}`}>
                          {item.status}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-900 text-sm font-medium py-4">{item.creationDate}</TableCell>
                    <TableCell className="text-gray-900 text-sm font-medium py-4">{item.limitDate}</TableCell>
                    <TableCell className="text-gray-900 text-sm font-semibold py-4">{item.value}</TableCell>
                    <TableCell className="text-center py-4">
                      {item.defenseSubmitted ? (
                        <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-red-500 mx-auto" />
                      )}
                    </TableCell>
                    <TableCell className="text-center py-4">
                      {item.defended ? (
                        <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-red-500 mx-auto" />
                      )}
                    </TableCell>
                    <TableCell className="py-4">
                      <div 
                        className="text-gray-900 text-sm font-mono cursor-pointer hover:bg-gray-100 hover:text-gray-700 rounded px-2 py-1 inline-flex items-center gap-2 transition-colors group"
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(item.transaction);
                        }}
                        title="Clique para copiar o código completo"
                      >
                        {truncateTransaction(item.transaction)}
                        <Copy className="w-3 h-3 text-gray-400 group-hover:text-gray-600 transition-colors opacity-0 group-hover:opacity-100" />
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <button
                        onClick={() => handleViewDetails(item.id)}
                        className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors mx-auto"
                        title="Ver detalhes"
                      >
                        <ChevronRight className="h-4 w-4 text-gray-600" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          <div className="flex items-center justify-between pt-4 text-sm text-gray-600">
            <div className="font-medium">
              Mostrando {filteredData.length} de {infringementData.length} resultados
            </div>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" className="text-gray-600 hover:text-gray-700 hover:bg-gray-50" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" isActive className="bg-gray-900 text-white hover:bg-gray-800">
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#" className="text-gray-600 hover:text-gray-700 hover:bg-gray-50" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Refunds;
