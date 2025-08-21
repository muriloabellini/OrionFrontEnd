
import { Copy } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { truncateEnd2End } from "../utils/transactionUtils";

interface End2EndCellProps {
  end2end: string;
}

export const End2EndCell = ({ end2end }: End2EndCellProps) => {
  const handleEnd2EndClick = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent row click navigation
    
    try {
      await navigator.clipboard.writeText(end2end);
      toast({
        variant: "success",
        title: "Código copiado!",
        description: "END2END foi copiado para a área de transferência.",
      });
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = end2end;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      
      toast({
        variant: "success",
        title: "Código copiado!",
        description: "END2END foi copiado para a área de transferência.",
      });
    }
  };

  return (
    <div 
      className="text-gray-900 text-sm font-mono cursor-pointer hover:bg-gray-100 hover:text-gray-700 rounded px-2 py-1 inline-flex items-center gap-2 transition-colors group"
      onClick={handleEnd2EndClick}
      title="Clique para copiar o código completo"
    >
      {truncateEnd2End(end2end)}
      <Copy className="w-3 h-3 text-gray-400 group-hover:text-gray-600 transition-colors opacity-0 group-hover:opacity-100" />
    </div>
  );
};
