
import React from "react";
import { Calendar } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface DateRangeFilterProps {
  selectedPeriod: string;
  setSelectedPeriod: (period: string) => void;
  dateRange: DateRange | undefined;
  setDateRange: (range: DateRange | undefined) => void;
  isCalendarOpen: boolean;
  setIsCalendarOpen: (open: boolean) => void;
}

export const DateRangeFilter = ({
  selectedPeriod,
  setSelectedPeriod,
  dateRange,
  setDateRange,
  isCalendarOpen,
  setIsCalendarOpen
}: DateRangeFilterProps) => {
  const handleDateRangeSelect = (range: DateRange | undefined) => {
    setDateRange(range);
    if (range?.from && range?.to) {
      setIsCalendarOpen(false);
    }
  };

  const clearDateRange = () => {
    setDateRange(undefined);
  };

  return (
    <div className="flex items-center gap-2">
      <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className={cn(
              "h-9 w-9",
              dateRange?.from && "bg-blue-50 border-blue-200"
            )}
          >
            <Calendar className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0" align="end">
          <div className="p-3">
            <CalendarComponent
              mode="range"
              defaultMonth={dateRange?.from}
              selected={dateRange}
              onSelect={handleDateRangeSelect}
              numberOfMonths={1}
              className="pointer-events-auto"
            />
            {dateRange?.from && (
              <div className="flex items-center justify-between pt-3 border-t">
                <div className="text-sm text-gray-600">
                  {dateRange.from && format(dateRange.from, "dd/MM/yyyy")}
                  {dateRange.to && ` - ${format(dateRange.to, "dd/MM/yyyy")}`}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearDateRange}
                  className="text-red-600 hover:text-red-700"
                >
                  Limpar
                </Button>
              </div>
            )}
          </div>
        </PopoverContent>
      </Popover>
      
      <Select value={selectedPeriod} onValueChange={setSelectedPeriod} disabled={!!dateRange?.from}>
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Período" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="7">Últimos 7 dias</SelectItem>
          <SelectItem value="15">Últimos 15 dias</SelectItem>
          <SelectItem value="30">Últimos 30 dias</SelectItem>
          <SelectItem value="60">Últimos 60 dias</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
