import { useState } from "react";
import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, AlertCircle, FileText, User, Building, DollarSign } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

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
  documentUrls?: {
    contratoSocial?: string;
    comprovanteEndereco?: string;
    documentoSocios?: string;
    declaracaoIR?: string;
    extratosBancarios?: string;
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

interface KycAnalysisDialogProps {
  request: KycRequest;
}

export const KycAnalysisDialog = ({ request }: KycAnalysisDialogProps) => {
  const [analysisNotes, setAnalysisNotes] = useState("");
  const [decision, setDecision] = useState<"approved" | "rejected" | null>(null);
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const { toast } = useToast();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  const documentLabels = {
    contratoSocial: "Contrato Social",
    comprovanteEndereco: "Comprovante de Endereço",
    documentoSocios: "Documentos dos Sócios",
    declaracaoIR: "Declaração de Imposto de Renda",
    extratosBancarios: "Extratos Bancários",
  };

  // URLs simuladas dos documentos
  const mockDocumentUrls = {
    contratoSocial: "/mock-documents/contrato-social.pdf",
    comprovanteEndereco: "/mock-documents/comprovante-endereco.pdf", 
    documentoSocios: "/mock-documents/documentos-socios.pdf",
    declaracaoIR: "/mock-documents/declaracao-ir.pdf",
    extratosBancarios: "/mock-documents/extratos-bancarios.pdf",
  };

  const handleDocumentClick = (documentKey: string) => {
    const documentUrl = mockDocumentUrls[documentKey as keyof typeof mockDocumentUrls];
    if (documentUrl) {
      // Simular abertura do documento em nova aba
      window.open(documentUrl, '_blank');
      toast({
        title: "Abrindo documento",
        description: `Visualizando ${documentLabels[documentKey as keyof typeof documentLabels]}`,
      });
    }
  };

  const handleApproval = () => {
    if (!analysisNotes.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, adicione observações sobre a análise.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Solicitação Aprovada",
      description: "A empresa foi aprovada para usar a plataforma.",
    });
    
    // Aqui seria feita a chamada para a API
    console.log("Aprovando solicitação:", request.id, analysisNotes);
  };

  const handleRejection = () => {
    if (!analysisNotes.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, adicione o motivo da recusa.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Solicitação Recusada",
      description: "A empresa foi recusada com base na análise.",
      variant: "destructive",
    });
    
    // Aqui seria feita a chamada para a API
    console.log("Recusando solicitação:", request.id, analysisNotes);
  };

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="text-xl font-bold">
          Análise KYC - {request.company}
        </DialogTitle>
      </DialogHeader>

      <Tabs defaultValue="documents" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="documents">Documentos</TabsTrigger>
          <TabsTrigger value="company">Empresa</TabsTrigger>
          <TabsTrigger value="financial">Financeiro</TabsTrigger>
          <TabsTrigger value="analysis">Análise</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Status dos Documentos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {request.documents && Object.entries(request.documents).map(([key, status]) => (
                <div 
                  key={key} 
                  className={`flex items-center justify-between p-3 border rounded-lg transition-all ${
                    status ? 'cursor-pointer hover:bg-blue-50 hover:border-blue-200' : ''
                  }`}
                  onClick={() => status && handleDocumentClick(key)}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <FileText className={`h-4 w-4 ${status ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span className={`font-medium ${status ? 'text-blue-600' : 'text-gray-600'}`}>
                      {documentLabels[key as keyof typeof documentLabels]}
                    </span>
                    {status && (
                      <span className="text-xs text-blue-500 bg-blue-50 px-2 py-1 rounded">
                        Clique para visualizar
                      </span>
                    )}
                  </div>
                  {status ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Enviado
                    </Badge>
                  ) : (
                    <Badge variant="destructive">
                      <XCircle className="h-4 w-4 mr-1" />
                      Pendente
                    </Badge>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="company" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Dados da Empresa
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Razão Social</Label>
                  <p className="font-medium">{request.companyData?.razaoSocial}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Nome Fantasia</Label>
                  <p className="font-medium">{request.companyData?.nomeFantasia}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">CNPJ</Label>
                  <p className="font-medium">{request.cnpj}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">CNAE</Label>
                  <p className="font-medium">{request.companyData?.cnae}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Data de Abertura</Label>
                  <p className="font-medium">{request.companyData?.dataAbertura && formatDate(request.companyData.dataAbertura)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Capital Social</Label>
                  <p className="font-medium">{request.companyData?.capitalSocial && formatCurrency(request.companyData.capitalSocial)}</p>
                </div>
              </div>

              <div className="mt-6">
                <Label className="text-sm font-medium text-gray-600 mb-2 block">Sócios</Label>
                <div className="space-y-2">
                  {request.companyData?.socios.map((socio, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{socio.nome}</p>
                          <p className="text-sm text-gray-600">{socio.cpf}</p>
                        </div>
                        <Badge variant="outline">{socio.participacao}%</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Análise Financeira
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <Label className="text-sm font-medium text-gray-600">Faturamento Médio Declarado</Label>
                  <p className="text-xl font-bold text-green-600">{formatCurrency(request.averageBilling)}</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <Label className="text-sm font-medium text-gray-600">Risco Calculado</Label>
                  <Badge className="bg-yellow-100 text-yellow-800 mt-1">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    Médio
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Checklist de Conformidade Financeira</h4>
                <div className="space-y-2">
                  {[
                    { item: "Faturamento compatível com atividade declarada", status: true },
                    { item: "Histórico financeiro consistente", status: true },
                    { item: "Ausência de restrições em órgãos de proteção", status: true },
                    { item: "Compatibilidade com perfil de risco da empresa", status: false },
                  ].map((check, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 rounded">
                      {check.status ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-yellow-600" />
                      )}
                      <span className={check.status ? "text-green-800" : "text-yellow-800"}>
                        {check.item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Decisão de Análise
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="analysis-notes" className="text-sm font-medium">
                  Observações da Análise *
                </Label>
                <Textarea
                  id="analysis-notes"
                  placeholder="Descreva os pontos observados na análise, conformidade com a legislação brasileira, fatores de risco identificados..."
                  value={analysisNotes}
                  onChange={(e) => setAnalysisNotes(e.target.value)}
                  className="mt-2 min-h-[120px]"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  onClick={handleApproval}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Aprovar Solicitação
                </Button>
                <Button
                  onClick={handleRejection}
                  variant="destructive"
                  className="flex-1"
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Recusar Solicitação
                </Button>
              </div>

              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Critérios de Análise - Lei Brasileira</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Resolução CMN 4.893/2021 - Política de Prevenção à Lavagem de Dinheiro</li>
                  <li>• Lei 9.613/98 - Crimes de Lavagem de Capitais</li>
                  <li>• Circular BACEN 3.978/2020 - Procedimentos KYC</li>
                  <li>• LGPD - Proteção de Dados Pessoais</li>
                  <li>• Resolução CMN 4.968/2021 - Gestão de Riscos</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DialogContent>
  );
};