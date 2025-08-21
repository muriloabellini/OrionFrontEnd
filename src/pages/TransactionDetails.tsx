import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Copy, CheckCircle, Clock, Download, RotateCcw } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useToast } from "@/hooks/use-toast";

const TransactionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock data - em um app real, você buscaria isso de uma API baseado no ID
  const transaction = {
    id,
    date: "2024-05-19T19:30:00",
    method: "PIX",
    amount: "R$ 2.672,14",
    status: "Efetivado",
    document: "013.859.715-41",
    end2end: "E35713491202505231807281206db5f",
    reference: "REF001",
    cliente: "Valdecy Batista de Souza",
    telefone: "(73) 99839-7336",
    email: "valdecybatistadesouza25@gmail.com",
    tipo: "Pix",
    movimento: "Crédito",
    metodoPagamento: "Chave Pix",
    descricao: "Saque 55460391 PATRICIA APARECIDA RODRIGUES",
    liquidacao: "23/05/2025, 15:07",
    origem: {
      nome: "HW PLATAFORMA DE PAGAMENTOS LTDA",
      instituicao: "PROTOTYPE IP S.A.",
      cpfCnpj: "60.299.637/0001-52"
    },
    destino: {
      nome: "Neopag Intermediacoes LTDA",
      instituicao: "PROTOTYPE IP S.A.",
      cpfCnpj: "59.976.440/0001-21"
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return format(date, "d 'de' MMMM 'de' yyyy, HH:mm", { locale: ptBR });
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        variant: "success",
        title: "Código copiado!",
        description: "Código de autenticação foi copiado para a área de transferência.",
      });
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      
      toast({
        variant: "success",
        title: "Código copiado!",
        description: "Código de autenticação foi copiado para a área de transferência.",
      });
    }
  };

  const downloadReceipt = () => {
    const receiptContent = `
COMPROVANTE DE TRANSAÇÃO
========================

ID da Transação: ${transaction.id}
Data: ${formatDateTime(transaction.date)}
Valor: ${transaction.amount}
Status: ${transaction.status}
Tipo: ${transaction.tipo}
Movimento: ${transaction.movimento}
Método: ${transaction.metodoPagamento}
Liquidação: ${transaction.liquidacao}
Documento: ${transaction.document}
Descrição: ${transaction.descricao}
Autenticação: ${transaction.end2end}

DADOS DO CLIENTE
================
Nome: ${transaction.cliente}
E-mail: ${transaction.email}
Telefone: ${transaction.telefone}
Documento: ${transaction.document}

ORIGEM
======
Nome: ${transaction.origem.nome}
Instituição: ${transaction.origem.instituicao}
CPF/CNPJ: ${transaction.origem.cpfCnpj}

DESTINO
=======
Nome: ${transaction.destino.nome}
Instituição: ${transaction.destino.instituicao}
CPF/CNPJ: ${transaction.destino.cpfCnpj}

Comprovante gerado em: ${format(new Date(), "d 'de' MMMM 'de' yyyy, HH:mm", { locale: ptBR })}
    `.trim();

    const blob = new Blob([receiptContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `comprovante-transacao-${transaction.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      variant: "success",
      title: "Download concluído!",
      description: "O comprovante foi baixado com sucesso.",
    });
  };

  const handleRefund = () => {
    toast({
      variant: "success",
      title: "Solicitação de estorno enviada!",
      description: "A solicitação de estorno foi processada com sucesso.",
    });
  };

  // Determinar se deve mostrar o botão de estornar
  const shouldShowRefundButton = () => {
    return transaction.movimento === "Crédito" && 
           transaction.status === "Efetivado";
  };

  return (
    <div className="space-y-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900 hover:bg-white/50"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Detalhes da Transação</h1>
              <p className="text-gray-600">ID: {transaction.id}</p>
            </div>
            <div className="flex items-center gap-3">
              {shouldShowRefundButton() && (
                <Button
                  onClick={handleRefund}
                  className="flex items-center gap-2 bg-green-500 text-white hover:bg-green-600"
                >
                  <RotateCcw className="w-4 h-4" />
                  Estornar
                </Button>
              )}
              <Button
                onClick={downloadReceipt}
                className="flex items-center gap-2 bg-background border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Download className="w-4 h-4" />
                Comprovante
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Main Content - Transaction Details */}
          <div className="space-y-6">
            {/* Transaction Details */}
            <Card className="bg-white border-gray-200 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-500" />
                  Informações da Transação
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Valor</span>
                      <div className="mt-1 text-3xl font-bold text-green-600">{transaction.amount}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Status</span>
                      <div className="mt-1 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-green-600 font-medium">{transaction.status}</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Tipo</span>
                      <div className="mt-1 text-gray-900 font-medium">{transaction.tipo}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Movimento</span>
                      <div className="mt-1 text-gray-900 font-medium">{transaction.movimento}</div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Método de Iniciação</span>
                      <div className="mt-1 text-gray-900 font-medium">{transaction.metodoPagamento}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Data</span>
                      <div className="mt-1 text-gray-900 font-medium">{formatDateTime(transaction.date)}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Liquidação</span>
                      <div className="mt-1 text-gray-900 font-medium">{transaction.liquidacao}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Documento</span>
                      <div className="mt-1 text-gray-900 font-medium">{transaction.document}</div>
                    </div>
                  </div>
                </div>
                
                <div className="border-t pt-4">
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Descrição</span>
                  <div className="mt-1 text-gray-900 font-medium">{transaction.descricao}</div>
                </div>
                
                <div className="border-t pt-4">
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Autenticação</span>
                  <div className="mt-1 flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <span className="text-gray-900 font-mono text-sm flex-1">{transaction.end2end}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(transaction.end2end)}
                      className="p-2 h-8 w-8 hover:bg-gray-200"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Data */}
            <Card className="bg-white border-gray-200 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-gray-900">Dados do Cliente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Nome</span>
                      <div className="mt-1 text-gray-900 font-medium">{transaction.cliente}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">E-mail</span>
                      <div className="mt-1 text-gray-900 font-medium">{transaction.email}</div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Telefone</span>
                      <div className="mt-1 text-gray-900 font-medium">{transaction.telefone}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Documento</span>
                      <div className="mt-1 text-gray-900 font-medium">{transaction.document}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetails;
