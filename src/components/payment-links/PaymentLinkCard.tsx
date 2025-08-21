
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, ExternalLink, Eye } from "lucide-react";

interface PaymentLink {
  id: string;
  description: string;
  amount: string;
  methods: string[];
  url: string;
}

interface PaymentLinkCardProps {
  link: PaymentLink;
  onCopyLink: (link: PaymentLink) => void;
  onViewDetails: (link: PaymentLink) => void;
}

export const PaymentLinkCard = ({ link, onCopyLink, onViewDetails }: PaymentLinkCardProps) => {
  return (
    <Card className="bg-white border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
      <div className="space-y-4">
        {/* Header with title and amount */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{link.description}</h3>
            <div className="text-2xl font-bold text-teal-600">{link.amount}</div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 flex items-center gap-2"
              onClick={() => onCopyLink(link)}
            >
              <Copy className="w-4 h-4" />
              Copiar Link
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 flex items-center gap-2"
              onClick={() => onViewDetails(link)}
            >
              <Eye className="w-4 h-4" />
              Ver Detalhes
            </Button>
          </div>
        </div>

        {/* Payment methods */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Métodos:</span>
          <div className="flex gap-2">
            {link.methods.map((method, index) => (
              <span 
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* URL section */}
        <div className="bg-gray-50 rounded-lg p-3 border">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 mb-1">Link de Pagamento</p>
              <p className="text-sm text-gray-700 truncate font-mono">{link.url}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="ml-2 text-gray-500 hover:text-gray-700"
              onClick={() => window.open(link.url, '_blank')}
            >
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};
