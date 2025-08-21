import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Webhook, TestTube, Copy, AlertCircle, CheckCircle } from "lucide-react";
import { useState } from "react";

export const WebhookSection = () => {
  const [webhookUrl, setWebhookUrl] = useState("https://sua-api.com/webhook");
  const [isWebhookEnabled, setIsWebhookEnabled] = useState(true);

  const webhookEvents = [
    { id: "payment.approved", name: "Pagamento Aprovado", enabled: true },
    { id: "payment.refused", name: "Pagamento Recusado", enabled: true },
    { id: "payment.pending", name: "Pagamento Pendente", enabled: false },
    { id: "refund.processed", name: "Estorno Processado", enabled: true },
    { id: "transfer.completed", name: "Transferência Concluída", enabled: false }
  ];

  const recentWebhooks = [
    {
      id: 1,
      event: "payment.approved",
      timestamp: "2024-01-15 14:32:15",
      status: "success",
      attempts: 1
    },
    {
      id: 2,
      event: "payment.refused",
      timestamp: "2024-01-15 14:28:42",
      status: "failed",
      attempts: 3
    },
    {
      id: 3,
      event: "refund.processed",
      timestamp: "2024-01-15 14:15:30",
      status: "success",
      attempts: 1
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="border-0 p-6 hover:shadow-lg transition-all duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Configurações de Webhook</h2>
          <div className="flex items-center gap-3">
            <Switch
              checked={isWebhookEnabled}
              onCheckedChange={setIsWebhookEnabled}
            />
            <span className="text-sm text-gray-600">
              {isWebhookEnabled ? "Ativo" : "Inativo"}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="text-gray-700">URL do Webhook</Label>
            <div className="flex mt-1">
              <Input 
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                placeholder="https://sua-api.com/webhook" 
                className="bg-white border-gray-200 text-gray-900 rounded-r-none"
              />
              <Button
                variant="outline"
                className="border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-l-none"
                onClick={() => navigator.clipboard.writeText(webhookUrl)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Esta URL receberá as notificações dos eventos configurados
            </p>
          </div>

          <div className="flex gap-3">
            <Button 
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
              disabled={!isWebhookEnabled}
            >
              Salvar Configurações
            </Button>
            <Button 
              variant="outline" 
              className="border-green-200 bg-green-50 text-green-600 hover:bg-green-100"
              disabled={!isWebhookEnabled}
            >
              <TestTube className="h-4 w-4 mr-2" />
              Testar Webhook
            </Button>
          </div>
        </div>
      </Card>

      <Card className="border-0 p-6 hover:shadow-lg transition-all duration-300">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Eventos do Webhook</h2>
        <p className="text-gray-600 mb-6 text-sm">
          Selecione quais eventos você deseja receber notificações
        </p>

        <div className="space-y-3">
          {webhookEvents.map((event) => (
            <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Switch checked={event.enabled} />
                <div>
                  <h3 className="font-medium text-gray-900">{event.name}</h3>
                  <p className="text-xs text-gray-500">{event.id}</p>
                </div>
              </div>
              <Badge variant={event.enabled ? "default" : "secondary"}>
                {event.enabled ? "Ativo" : "Inativo"}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-0 p-6 hover:shadow-lg transition-all duration-300">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Histórico de Webhooks</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Evento</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Data/Hora</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Tentativas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentWebhooks.map((webhook) => (
                <tr key={webhook.id}>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Webhook className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-900">{webhook.event}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600 text-sm">
                    {webhook.timestamp}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {webhook.status === "success" ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      )}
                      <Badge 
                        variant={webhook.status === "success" ? "default" : "destructive"}
                        className={webhook.status === "success" ? "bg-green-100 text-green-700" : ""}
                      >
                        {webhook.status === "success" ? "Sucesso" : "Falha"}
                      </Badge>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {webhook.attempts}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Exemplo de Payload</h2>
        <p className="text-sm text-gray-600 mb-4">
          Estrutura JSON que será enviada para sua URL de webhook
        </p>
        
        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm font-mono overflow-x-auto">
          <pre>{`{
  "event": "payment.approved",
  "timestamp": "2024-01-15T14:32:15Z",
  "data": {
    "transaction_id": "txn_123456789",
    "amount": 100.00,
    "currency": "BRL",
    "payment_method": "pix",
    "customer": {
      "name": "João Silva",
      "email": "joao@email.com"
    }
  }
}`}</pre>
        </div>
      </Card>
    </div>
  );
};