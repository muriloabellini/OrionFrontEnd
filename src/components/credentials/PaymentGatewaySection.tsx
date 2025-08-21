
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const PaymentGatewaySection = () => {
  return (
    <Card className="bg-white border-0 p-6 hover:shadow-lg transition-all duration-300">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Gateway de Pagamento</h2>
      <div className="space-y-4">
        <div>
          <Label className="text-gray-700">Client ID</Label>
          <Input 
            placeholder="Digite seu Client ID" 
            className="bg-white border-gray-200 text-gray-900 mt-1"
          />
        </div>
        <div>
          <Label className="text-gray-700">Client Secret</Label>
          <Input 
            type="password" 
            placeholder="Digite seu Client Secret" 
            className="bg-white border-gray-200 text-gray-900 mt-1"
          />
        </div>
        <div>
          <Label className="text-gray-700">Ambiente</Label>
          <select className="w-full px-3 py-2 mt-1 bg-white border border-gray-200 rounded-md text-gray-900">
            <option value="sandbox">Sandbox</option>
            <option value="production">Produção</option>
          </select>
        </div>
      </div>
    </Card>
  );
};
