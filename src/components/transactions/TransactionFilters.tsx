
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, Search } from "lucide-react";

interface TransactionFiltersProps {
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  methodFilter: string;
  setMethodFilter: (value: string) => void;
  parcelasFilter: string;
  setParcelasFilter: (value: string) => void;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

export const TransactionFilters = ({
  statusFilter,
  setStatusFilter,
  methodFilter,
  setMethodFilter,
  parcelasFilter,
  setParcelasFilter,
  searchTerm,
  setSearchTerm,
}: TransactionFiltersProps) => {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Buscar por documento, End2End ou referência..."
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
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px] bg-white border-gray-200 text-gray-900">
            <SelectValue>
              {statusFilter === "all" ? "Status" : statusFilter}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os status</SelectItem>
            <SelectItem value="Aprovado">Aprovado</SelectItem>
            <SelectItem value="Pendente">Pendente</SelectItem>
            <SelectItem value="Reembolsado">Reembolsado</SelectItem>
          </SelectContent>
        </Select>

        <Select value={methodFilter} onValueChange={setMethodFilter}>
          <SelectTrigger className="w-[180px] bg-white border-gray-200 text-gray-900">
            <SelectValue>
              {methodFilter === "all" ? "Forma de pagamento" : methodFilter}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os métodos</SelectItem>
            <SelectItem value="PIX">PIX</SelectItem>
            <SelectItem value="Cartão">Cartão</SelectItem>
            <SelectItem value="Boleto">Boleto</SelectItem>
          </SelectContent>
        </Select>

        <Select value={parcelasFilter} onValueChange={setParcelasFilter}>
          <SelectTrigger className="w-[180px] bg-white border-gray-200 text-gray-900">
            <SelectValue>
              {parcelasFilter === "all" ? "Parcelas" : `${parcelasFilter}x`}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as parcelas</SelectItem>
            <SelectItem value="1">1</SelectItem>
            <SelectItem value="2">2</SelectItem>
            <SelectItem value="3">3</SelectItem>
            <SelectItem value="4">4</SelectItem>
            <SelectItem value="5">5</SelectItem>
            <SelectItem value="6">6</SelectItem>
            <SelectItem value="7">7</SelectItem>
            <SelectItem value="8">8</SelectItem>
            <SelectItem value="9">9</SelectItem>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="11">11</SelectItem>
            <SelectItem value="12">12</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
