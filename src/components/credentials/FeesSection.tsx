import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Receipt, Smartphone } from "lucide-react";

export const FeesSection = () => {
  const fees = {
    pix: {
      send: 0,
      receive: 0,
      description: "Envio e recebimento gratuitos"
    },
    card: {
      credit: 2.99,
      debit: 1.99,
      description: "Taxa por transação aprovada"
    },
    boleto: {
      issue: 3.50,
      receive: 0,
      description: "Taxa de emissão"
    }
  };

  const formatFee = (fee: number, isPercentage = false) => {
    if (fee === 0) return "Gratuito";
    return isPercentage ? `${fee}%` : `R$ ${fee.toFixed(2)}`;
  };

  return (
    <div className="space-y-6">
      <Card className="border-0 p-6 hover:shadow-lg transition-all duration-300">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Tabela de Taxas</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* PIX */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Smartphone className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">PIX</h3>
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  Gratuito
                </Badge>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-green-100">
                <span className="text-sm text-gray-600">Enviar</span>
                <span className="font-medium text-gray-900">{formatFee(fees.pix.send)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-green-100">
                <span className="text-sm text-gray-600">Receber</span>
                <span className="font-medium text-gray-900">{formatFee(fees.pix.receive)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-3">{fees.pix.description}</p>
            </div>
          </div>

          {/* Cartão */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border border-emerald-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-emerald-100 rounded-lg">
                <CreditCard className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Cartão</h3>
                <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                  Variável
                </Badge>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-emerald-100">
                <span className="text-sm text-gray-600">Crédito</span>
                <span className="font-medium text-gray-900">{formatFee(fees.card.credit, true)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-emerald-100">
                <span className="text-sm text-gray-600">Débito</span>
                <span className="font-medium text-gray-900">{formatFee(fees.card.debit, true)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-3">{fees.card.description}</p>
            </div>
          </div>

          {/* Boleto */}
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-xl border border-orange-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Receipt className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Boleto</h3>
                <Badge variant="outline" className="border-orange-200 text-orange-700">
                  Fixo
                </Badge>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-orange-100">
                <span className="text-sm text-gray-600">Emissão</span>
                <span className="font-medium text-gray-900">{formatFee(fees.boleto.issue)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-orange-100">
                <span className="text-sm text-gray-600">Recebimento</span>
                <span className="font-medium text-gray-900">{formatFee(fees.boleto.receive)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-3">{fees.boleto.description}</p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="border-0 p-6 hover:shadow-lg transition-all duration-300">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Detalhes das Taxas</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Método de Pagamento</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Tipo</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Taxa</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Prazo de Liquidação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-3 px-4 text-gray-900">PIX</td>
                <td className="py-3 px-4 text-gray-600">Transferência instantânea</td>
                <td className="py-3 px-4 text-green-600 font-medium">Gratuito</td>
                <td className="py-3 px-4 text-gray-600">Imediato</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-900">Cartão de Crédito</td>
                <td className="py-3 px-4 text-gray-600">Pagamento parcelado</td>
                <td className="py-3 px-4 text-emerald-600 font-medium">2,99%</td>
                <td className="py-3 px-4 text-gray-600">D+30</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-900">Cartão de Débito</td>
                <td className="py-3 px-4 text-gray-600">Pagamento à vista</td>
                <td className="py-3 px-4 text-emerald-600 font-medium">1,99%</td>
                <td className="py-3 px-4 text-gray-600">D+1</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-gray-900">Boleto Bancário</td>
                <td className="py-3 px-4 text-gray-600">Pagamento à vista</td>
                <td className="py-3 px-4 text-orange-600 font-medium">R$ 3,50</td>
                <td className="py-3 px-4 text-gray-600">D+1</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};