import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Info, FileText, CheckCircle, Clock, CreditCard, Shield, Send, Paperclip, Copy, EyeIcon, EyeOffIcon } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const infringementData = [
  {
    id: "1",
    status: "Concluído",
    creationDate: "10/04/2025 - 14:12:05",
    limitDate: "15/04/2025 - 14:12:05",
    value: "R$ 16,90",
    transaction: "E9040088282504091510374194639Z5",
    defenseSubmitted: true,
    defended: true,
    documentPayer: "489.956.598-40",
    documentReceiver: "51.628.687/0001-45",
    summary: "Infração recebida por solicitação de outra conta",
    openingDetails: "Cliente relatou que uma das transações dela se trata de uma assinatura, porém ela gostaria de cancelar pois a plataforma não funciona, tentou entrar em contato e não conseguiu, cliente teve um outro valor também que identifica que caiu em um golpe por um site",
    institutionPosition: "Discordou",
    transactionDetails: {
      payerName: "FABIOLA NASCIMENTO SANTANA",
      payerDocument: "459.954.468-00",
      endToEnd: "E00416968202504091956PrGgjbcy30t",
      txId: "f65e7f0b904a468801c4344c583143",
      transactionDate: "09/04/2025 - 16:55:21"
    },
    defenseHistory: [
      {
        id: "1",
        message: "Reembolso realizado, favor desconsiderar o med",
        date: "09/04/2025 - 17:19:36"
      }
    ]
  }
];

const InfractionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [defenseText, setDefenseText] = useState("");
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [showValues, setShowValues] = useState(true);
  
  const infraction = infringementData.find(item => item.id === id);
  
  if (!infraction) {
    return (
      <div className="space-y-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/refunds')}
              className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900 hover:bg-white/50"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <h1 className="text-3xl font-bold text-gray-900">Infração não encontrada</h1>
          </div>
        </div>
      </div>
    );
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAttachedFile(file);
    }
  };

  const handleSendDefense = () => {
    if (!defenseText.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, escreva uma defesa antes de enviar.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Defesa enviada",
      description: "Sua defesa foi enviada com sucesso.",
    });
    
    setDefenseText("");
    setAttachedFile(null);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        variant: "success",
        title: "Código copiado!",
        description: "Código foi copiado para a área de transferência.",
      });
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      
      toast({
        variant: "success",
        title: "Código copiado!",
        description: "Código foi copiado para a área de transferência.",
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/refunds')}
            className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900 hover:bg-white/50"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
          
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-gray-900">Detalhes da Infração</h1>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-gray-600 font-medium">Visualize os detalhes completos da infração e seu andamento.</p>
              </div>
            </div>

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
          </div>
        </div>

        {/* Status Alert */}
        <Alert className="bg-green-50 border-green-200 mb-8">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700">
            <strong>Infração encerrada - Concluída</strong>
            <br />
            A infração foi analisada e encerrada pela instituição.
          </AlertDescription>
        </Alert>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Informações da Infração */}
          <Card className="bg-white border-gray-200 shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-500" />
                Informações da Infração
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Status</span>
                  <div className="mt-1 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-green-600 font-medium">{infraction.status}</span>
                  </div>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Data de Criação</span>
                  <div className="mt-1 text-gray-900 font-medium">{infraction.creationDate}</div>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Data Limite</span>
                  <div className="mt-1 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-red-500" />
                    <span className="text-red-600 font-medium">{infraction.limitDate}</span>
                  </div>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Valor</span>
                  <div className="mt-1 text-2xl font-bold text-red-600">
                    {showValues ? infraction.value : '••••••'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Posição da Instituição */}
          <Card className="bg-white border-gray-200 shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-orange-500" />
                Posição da Instituição
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Documento Pagador</span>
                  <div className="mt-1 text-gray-900 font-medium">{infraction.documentPayer}</div>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Documento Recebedor</span>
                  <div className="mt-1 text-gray-900 font-medium">{infraction.documentReceiver}</div>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Posição da Instituição</span>
                  <div className="mt-1 text-gray-900 font-medium">{infraction.institutionPosition}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detalhes da Transação */}
        <Card className="bg-white border-gray-200 shadow-lg mb-8">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-purple-500" />
              Detalhes da Transação
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Nome do Pagador</span>
                  <div className="mt-1 text-gray-900 font-medium">{infraction.transactionDetails.payerName}</div>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">CPF/CNPJ do Pagador</span>
                  <div className="mt-1 text-gray-900 font-medium">{infraction.transactionDetails.payerDocument}</div>
                </div>
                
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Data da Transação</span>
                  <div className="mt-1 text-gray-900 font-medium">{infraction.transactionDetails.transactionDate}</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">End2End</span>
                  <div className="mt-1 flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <span className="text-gray-900 font-mono text-sm flex-1">{infraction.transactionDetails.endToEnd}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(infraction.transactionDetails.endToEnd)}
                      className="p-2 h-8 w-8 hover:bg-gray-200"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Histórico de Defesas */}
        <Card className="bg-white border-gray-200 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-500" />
              Histórico de Defesas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Lista de defesas existentes */}
            <div className="space-y-4">
              {infraction.defenseHistory.map((defense) => (
                <div key={defense.id} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                  <div className="flex-1">
                    <p className="text-gray-900">{defense.message}</p>
                    <p className="text-sm text-gray-500 mt-1">{defense.date}</p>
                  </div>
                </div>
              ))}
            </div>

            <Separator />

            {/* Formulário para nova defesa */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="defense-text">Escrever nova defesa</Label>
                <Textarea
                  id="defense-text"
                  placeholder="Digite sua defesa aqui..."
                  value={defenseText}
                  onChange={(e) => setDefenseText(e.target.value)}
                  className="mt-2 min-h-[120px]"
                />
              </div>
              
              <div>
                <Label htmlFor="file-attachment">Anexar arquivos</Label>
                <div className="mt-2">
                  <Input
                    id="file-attachment"
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Button
                    variant="outline"
                    onClick={() => document.getElementById('file-attachment')?.click()}
                    className="gap-2"
                  >
                    <Paperclip className="h-4 w-4" />
                    {attachedFile ? attachedFile.name : "Escolher arquivo"}
                  </Button>
                </div>
              </div>

              <Button 
                onClick={handleSendDefense}
                className="bg-green-500 hover:bg-green-600 text-white gap-2"
              >
                <Send className="h-4 w-4" />
                Enviar Defesa
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InfractionDetails;
