import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Filter, ChevronLeft, ChevronRight, EyeIcon, EyeOffIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KycAnalysisDialog } from "@/components/kyc/KycAnalysisDialog";

interface KycRequest {
  id: string;
  company: string;
  cnpj: string;
  averageBilling: number;
  createdAt: string;
  status: "pending" | "approved" | "rejected" | "under_analysis";
  documents?: {
    contratoSocial: boolean;
    comprovanteEndereco: boolean;
    documentoSocios: boolean;
    declaracaoIR: boolean;
    extratosBancarios: boolean;
  };
  companyData?: {
    razaoSocial: string;
    nomeFantasia: string;
    cnae: string;
    dataAbertura: string;
    capitalSocial: number;
    socios: Array<{
      nome: string;
      cpf: string;
      participacao: number;
    }>;
  };
}

const mockRequests: KycRequest[] = [
  {
    id: "1",
    company: "NICOLE RODRIGUES DURAES",
    cnpj: "59.561.823/0001-38",
    averageBilling: 1000000,
    createdAt: "2024-07-16",
    status: "under_analysis",
    documents: {
      contratoSocial: true,
      comprovanteEndereco: true,
      documentoSocios: true,
      declaracaoIR: false,
      extratosBancarios: true,
    },
    companyData: {
      razaoSocial: "NICOLE RODRIGUES DURAES ME",
      nomeFantasia: "NR Tech Solutions",
      cnae: "6201-5/00",
      dataAbertura: "2023-01-15",
      capitalSocial: 50000,
      socios: [
        {
          nome: "Nicole Rodrigues Duraes",
          cpf: "123.456.789-00",
          participacao: 100,
        },
      ],
    },
  },
];

const KycRequests = () => {
  const [selectedTab, setSelectedTab] = useState("pending");
  const [selectedRequest, setSelectedRequest] = useState<KycRequest | null>(null);
  const [showValues, setShowValues] = useState(true);

  const pendingRequests = mockRequests.filter(req => ["pending", "under_analysis"].includes(req.status));
  const rejectedRequests = mockRequests.filter(req => req.status === "rejected");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary">Pendente</Badge>;
      case "under_analysis":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Em Análise</Badge>;
      case "approved":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Aprovado</Badge>;
      case "rejected":
        return <Badge variant="destructive">Recusado</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const RequestCard = ({ request }: { request: KycRequest }) => (
    <div className="flex items-center justify-between p-4 border-b border-gray-200 hover:bg-gray-50">
      <div className="flex items-center gap-4">
        <Avatar className="h-10 w-10 bg-teal-100">
          <AvatarFallback className="text-teal-600 font-semibold">
            {request.company.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium text-gray-900">{request.cnpj} {request.company}</h3>
            {getStatusBadge(request.status)}
          </div>
          <p className="text-sm text-gray-500">{request.cnpj}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold text-gray-900">
          {showValues ? formatCurrency(request.averageBilling) : '••••••••'}
        </p>
        <p className="text-sm text-gray-500">{formatDate(request.createdAt)}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Solicitações KYC</h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-gray-600 font-medium">
              Veja a lista de todas as solicitações <span className="text-teal-600">pendentes (1)</span> e <span className="text-red-600">recusadas (0)</span> para usar a plataforma
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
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
          
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filtros
          </Button>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pending" className="data-[state=active]:bg-teal-600 data-[state=active]:text-white">
            PENDENTES
          </TabsTrigger>
          <TabsTrigger value="rejected" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
            RECUSADAS
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6">
          <Card>
            <CardHeader className="pb-0">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">EMPRESA</h3>
                </div>
                <div className="flex gap-8 text-sm font-medium text-gray-600">
                  <span>FATURAMENTO MÉDIO</span>
                  <span>CRIADO EM</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              {pendingRequests.length > 0 ? (
                <div className="space-y-0">
                  {pendingRequests.map((request) => (
                    <Dialog key={request.id}>
                      <DialogTrigger asChild>
                        <div className="cursor-pointer">
                          <RequestCard request={request} />
                        </div>
                      </DialogTrigger>
                      <KycAnalysisDialog request={request} />
                    </Dialog>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  Nenhuma solicitação pendente
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rejected" className="mt-6">
          <Card>
            <CardHeader className="pb-0">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">EMPRESA</h3>
                </div>
                <div className="flex gap-8 text-sm font-medium text-gray-600">
                  <span>FATURAMENTO MÉDIO</span>
                  <span>CRIADO EM</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              {rejectedRequests.length > 0 ? (
                <div className="space-y-0">
                  {rejectedRequests.map((request) => (
                    <RequestCard key={request.id} request={request} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  Nenhuma solicitação recusada
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Paginação */}
      <div className="flex items-center justify-center gap-2">
        <Button variant="outline" size="sm" disabled>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" className="bg-teal-600 text-white">
          1
        </Button>
        <Button variant="outline" size="sm" disabled>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default KycRequests;