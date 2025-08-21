
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon, Download, FileText, FileSpreadsheet } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface ExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ExportDialog = ({ open, onOpenChange }: ExportDialogProps) => {
  const [startDate, setStartDate] = useState<Date | undefined>(new Date(2025, 5, 1)); // June 1, 2025
  const [endDate, setEndDate] = useState<Date | undefined>(new Date(2025, 5, 17)); // June 17, 2025
  const [groupLaunches, setGroupLaunches] = useState(false);
  const [useFilters, setUseFilters] = useState(false);

  const handleExport = (format: string) => {
    toast({
      title: "Exportação iniciada",
      description: `Exportando extrato em formato ${format}...`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] bg-white border border-gray-200 p-0">
        <DialogHeader className="px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Download className="w-4 h-4 text-blue-600" />
            </div>
            <DialogTitle className="text-lg font-semibold text-gray-900">
              Exportar extrato
            </DialogTitle>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Selecione o período desejado para exportar o extrato.
          </p>
        </DialogHeader>

        <div className="px-6 py-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                DE *
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal border-gray-200 text-gray-900 h-10",
                      !startDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, "dd/MM/yyyy", { locale: ptBR }) : "Selecionar data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-72 p-0 bg-white border border-gray-200 shadow-lg" align="start">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                    className="p-2 pointer-events-auto text-sm"
                    locale={ptBR}
                    classNames={{
                      months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                      month: "space-y-4",
                      caption: "flex justify-center pt-1 relative items-center",
                      caption_label: "text-sm font-medium",
                      nav: "space-x-1 flex items-center",
                      nav_button: "h-6 w-6 bg-transparent p-0 opacity-50 hover:opacity-100",
                      nav_button_previous: "absolute left-1",
                      nav_button_next: "absolute right-1",
                      table: "w-full border-collapse space-y-1",
                      head_row: "flex",
                      head_cell: "text-muted-foreground rounded-md w-8 font-normal text-xs",
                      row: "flex w-full mt-1",
                      cell: "h-8 w-8 text-center text-xs p-0 relative",
                      day: "h-8 w-8 p-0 font-normal aria-selected:opacity-100 text-xs",
                      day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                      day_today: "bg-accent text-accent-foreground",
                      day_outside: "text-muted-foreground opacity-50",
                      day_disabled: "text-muted-foreground opacity-50",
                    }}
                  />
                  <div className="p-2 border-t border-gray-200">
                    <div className="flex justify-between items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setStartDate(undefined)}
                        className="text-gray-600 hover:text-gray-700 hover:bg-gray-50 text-xs px-2 py-1 h-7"
                      >
                        Limpar
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => setStartDate(new Date())}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 h-7"
                      >
                        Hoje
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                ATÉ *
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal border-gray-200 text-gray-900 h-10",
                      !endDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(endDate, "dd/MM/yyyy", { locale: ptBR }) : "Selecionar data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-72 p-0 bg-white border border-gray-200 shadow-lg" align="start">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    initialFocus
                    className="p-2 pointer-events-auto text-sm"
                    locale={ptBR}
                    classNames={{
                      months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                      month: "space-y-4",
                      caption: "flex justify-center pt-1 relative items-center",
                      caption_label: "text-sm font-medium",
                      nav: "space-x-1 flex items-center",
                      nav_button: "h-6 w-6 bg-transparent p-0 opacity-50 hover:opacity-100",
                      nav_button_previous: "absolute left-1",
                      nav_button_next: "absolute right-1",
                      table: "w-full border-collapse space-y-1",
                      head_row: "flex",
                      head_cell: "text-muted-foreground rounded-md w-8 font-normal text-xs",
                      row: "flex w-full mt-1",
                      cell: "h-8 w-8 text-center text-xs p-0 relative",
                      day: "h-8 w-8 p-0 font-normal aria-selected:opacity-100 text-xs",
                      day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                      day_today: "bg-accent text-accent-foreground",
                      day_outside: "text-muted-foreground opacity-50",
                      day_disabled: "text-muted-foreground opacity-50",
                    }}
                  />
                  <div className="p-2 border-t border-gray-200">
                    <div className="flex justify-between items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEndDate(undefined)}
                        className="text-gray-600 hover:text-gray-700 hover:bg-gray-50 text-xs px-2 py-1 h-7"
                      >
                        Limpar
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => setEndDate(new Date())}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 h-7"
                      >
                        Hoje
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="group-launches"
                checked={groupLaunches}
                onCheckedChange={(checked) => setGroupLaunches(checked as boolean)}
                className="border-green-500 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
              />
              <Label htmlFor="group-launches" className="text-sm text-gray-700">
                Agrupar lançamento de lotes
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="use-filters"
                checked={useFilters}
                onCheckedChange={(checked) => setUseFilters(checked as boolean)}
                className="border-green-500 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
              />
              <Label htmlFor="use-filters" className="text-sm text-gray-700">
                Utilizar filtros aplicados na tabela
              </Label>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => handleExport("Excel")}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white h-11"
            >
              <FileSpreadsheet className="w-4 h-4 mr-2" />
              Excel
            </Button>

            <Button
              onClick={() => handleExport("OFX")}
              variant="outline"
              className="flex-1 border-blue-500 text-blue-600 hover:bg-blue-50 h-11"
            >
              <FileText className="w-4 h-4 mr-2" />
              OFX
            </Button>

            <Button
              onClick={() => handleExport("PDF")}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white h-11"
            >
              <FileText className="w-4 h-4 mr-2" />
              PDF
            </Button>

            <Button
              onClick={() => handleExport("CNAB")}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white h-11"
            >
              <FileText className="w-4 h-4 mr-2" />
              CNAB
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExportDialog;
