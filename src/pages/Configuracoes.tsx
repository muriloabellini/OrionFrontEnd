import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Configuracoes() {
  const [paymentMethods, setPaymentMethods] = useState({
    pix: true,
    card: true,
    boleto: true
  });

  const [chargebackSettings, setChargebackSettings] = useState({
    returnTaxOnChargeback: false,
    discountChargebackFromBalance: true,
    enablePreChargeback: true,
    preChargebackOnChargeback: true,
    discountPreChargebackFromBalance: true
  });

  const [cryptoTransfers, setCryptoTransfers] = useState({
    enabled: true,
    dailyLimit: true
  });

  const [transfers, setTransfers] = useState({
    enabled: true,
    dailyLimit: true,
    validateOwnership: false,
    retryOnFailure: false,
    allowApiWithdraw: false
  });

  const [anticipation, setAnticipation] = useState({
    enabled: true
  });

  const [emergencyReserve, setEmergencyReserve] = useState({
    reserveOnlyAdvancement: true
  });

  const [additionalSettings, setAdditionalSettings] = useState({
    allowEditSocialReason: false,
    showLiquidValue: true,
    showInstallmentRates: false
  });

  const [showTaxModal, setShowTaxModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Configurações</h1>
          <p className="text-gray-600 mt-1">
            Configure as regras globais do sistema
          </p>
        </div>
      </div>

      {/* Métodos de Pagamento */}
      <Card className="border-gray-200/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Métodos de Pagamento
          </CardTitle>
          <p className="text-sm text-gray-600">
            Veja e edite os métodos de pagamento disponíveis em seu gateway e altere suas taxas
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Habilitar Pix:</Label>
                <Switch
                  checked={paymentMethods.pix}
                  onCheckedChange={(checked) => setPaymentMethods(prev => ({...prev, pix: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Valor Máximo de Pix:</Label>
                <Input defaultValue="R$ 2.500,00" className="mt-1" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Habilitar Cartão:</Label>
                <Switch
                  checked={paymentMethods.card}
                  onCheckedChange={(checked) => setPaymentMethods(prev => ({...prev, card: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Valor Máximo de Cartão:</Label>
                <Input defaultValue="R$ 600,00" className="mt-1" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Habilitar Boleto:</Label>
                <Switch
                  checked={paymentMethods.boleto}
                  onCheckedChange={(checked) => setPaymentMethods(prev => ({...prev, boleto: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Valor Máximo de Boleto:</Label>
                <Input defaultValue="R$ 10.000,00" className="mt-1" />
              </div>
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button 
              className="bg-teal-600 hover:bg-teal-700 text-white"
              onClick={() => setShowTaxModal(true)}
            >
              Alterar Taxas
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Estornos */}
      <Card className="border-gray-200/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Estornos
          </CardTitle>
          <p className="text-sm text-gray-600">
            Veja e configure os métodos de estorno e Pré-Chargeback
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Devolver Taxa no Estorno:</Label>
                <Switch
                  checked={chargebackSettings.returnTaxOnChargeback}
                  onCheckedChange={(checked) => setChargebackSettings(prev => ({...prev, returnTaxOnChargeback: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Descontar Estorno do Saldo Disponível:</Label>
                <Switch
                  checked={chargebackSettings.discountChargebackFromBalance}
                  onCheckedChange={(checked) => setChargebackSettings(prev => ({...prev, discountChargebackFromBalance: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Descontar Pré-Chargeback do Saldo Disponível:</Label>
                <Switch
                  checked={chargebackSettings.discountPreChargebackFromBalance}
                  onCheckedChange={(checked) => setChargebackSettings(prev => ({...prev, discountPreChargebackFromBalance: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Habilitar Pré-Chargeback:</Label>
                <Switch
                  checked={chargebackSettings.enablePreChargeback}
                  onCheckedChange={(checked) => setChargebackSettings(prev => ({...prev, enablePreChargeback: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Valor do Pré-Chargeback:</Label>
                <Input defaultValue="R$ 110,00" className="mt-1" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Pré-Chargeback no Estorno:</Label>
                <Switch
                  checked={chargebackSettings.preChargebackOnChargeback}
                  onCheckedChange={(checked) => setChargebackSettings(prev => ({...prev, preChargebackOnChargeback: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transferências Cripto */}
      <Card className="border-gray-200/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Transferências Cripto
          </CardTitle>
          <p className="text-sm text-gray-600">
            Veja e edite os dados de transferências cripto
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Habilitar Transferências:</Label>
                <Switch
                  checked={cryptoTransfers.enabled}
                  onCheckedChange={(checked) => setCryptoTransfers(prev => ({...prev, enabled: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <p className="text-xs text-gray-500">CaaS: Conta SHIELDCOIN</p>
              
              <div>
                <Label className="text-sm font-medium">Tipo de Aprovação:</Label>
                <Select defaultValue="enviar-analise">
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="enviar-analise">Enviar para análise</SelectItem>
                    <SelectItem value="automatico">Automático</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Limite Diário:</Label>
                <Switch
                  checked={cryptoTransfers.dailyLimit}
                  onCheckedChange={(checked) => setCryptoTransfers(prev => ({...prev, dailyLimit: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Taxa Fixa:</Label>
                <Input defaultValue="R$ 15,00" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Valor Mínimo:</Label>
                <Input defaultValue="R$ 350,00" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Limite Máximo Diário:</Label>
                <Input defaultValue="R$ 10.000,00" className="mt-1" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Taxa Variável:</Label>
                <Input defaultValue="% 6,00" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Valor Máximo:</Label>
                <Input defaultValue="R$ 5.000,00" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Tempo Entre Transferências:</Label>
                <Input defaultValue="20" className="mt-1" />
                <p className="text-xs text-gray-500 mt-1">* Em Minutos</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Permitir Saque Cripto via API:</Label>
              <Switch className="data-[state=checked]:bg-teal-600" />
            </div>
            
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Permitir Criação de Carteira Cripto via API:</Label>
              <Switch className="data-[state=checked]:bg-teal-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transferências */}
      <Card className="border-gray-200/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Transferências
          </CardTitle>
          <p className="text-sm text-gray-600">
            Veja e edite os dados de transferências
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Habilitar Transferências:</Label>
                <Switch
                  checked={transfers.enabled}
                  onCheckedChange={(checked) => setTransfers(prev => ({...prev, enabled: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <p className="text-xs text-gray-500">BaaS: Conta TREEAL</p>
              
              <div>
                <Label className="text-sm font-medium">Tipo de Aprovação:</Label>
                <Select defaultValue="enviar-analise">
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="enviar-analise">Enviar para análise</SelectItem>
                    <SelectItem value="automatico">Automático</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Limite Diário:</Label>
                <Switch
                  checked={transfers.dailyLimit}
                  onCheckedChange={(checked) => setTransfers(prev => ({...prev, dailyLimit: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Taxa Fixa:</Label>
                <Input defaultValue="R$ 10,00" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Valor Mínimo:</Label>
                <Input defaultValue="R$ 110,00" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Limite Máximo Diário:</Label>
                <Input defaultValue="R$ 30.000,00" className="mt-1" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Taxa Variável:</Label>
                <Input defaultValue="% 0,50" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Valor Máximo:</Label>
                <Input defaultValue="R$ 5.000,00" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Tempo Entre Transferências:</Label>
                <Input defaultValue="5" className="mt-1" />
                <p className="text-xs text-gray-500 mt-1">* Em Minutos</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Validar Titularidade:</Label>
              <Switch
                checked={transfers.validateOwnership}
                onCheckedChange={(checked) => setTransfers(prev => ({...prev, validateOwnership: checked}))}
                  className="data-[state=checked]:bg-teal-600"
              />
            </div>
            <p className="text-xs text-gray-500 col-span-2">Se ativado, permite saque apenas para o titular da conta</p>
            
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Retentativa de Saque:</Label>
              <Switch
                checked={transfers.retryOnFailure}
                onCheckedChange={(checked) => setTransfers(prev => ({...prev, retryOnFailure: checked}))}
                  className="data-[state=checked]:bg-teal-600"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Permitir Saque via API:</Label>
              <Switch
                checked={transfers.allowApiWithdraw}
                onCheckedChange={(checked) => setTransfers(prev => ({...prev, allowApiWithdraw: checked}))}
                  className="data-[state=checked]:bg-teal-600"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reserva de Emergência */}
      <Card className="border-gray-200/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Reserva de Emergência
          </CardTitle>
          <p className="text-sm text-gray-600">
            Veja e configure a reserva de emergência de seus vendedores
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Pix - Liberação em Dias:</Label>
                <Input defaultValue="365" className="mt-1" />
              </div>
              <div>
                <Label className="text-sm font-medium">Pix - Porcentagem:</Label>
                <Input defaultValue="% 4,00" className="mt-1" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Cartão - Liberação em Dias:</Label>
                <Input defaultValue="365" className="mt-1" />
              </div>
              <div>
                <Label className="text-sm font-medium">Cartão - Porcentagem:</Label>
                <Input defaultValue="% 28,00" className="mt-1" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Boleto - Liberação em Dias:</Label>
                <Input defaultValue="365" className="mt-1" />
              </div>
              <div>
                <Label className="text-sm font-medium">Boleto - Porcentagem:</Label>
                <Input defaultValue="% 5,00" className="mt-1" />
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Reserva Somente na Antecipação:</Label>
            <Switch
              checked={emergencyReserve.reserveOnlyAdvancement}
              onCheckedChange={(checked) => setEmergencyReserve(prev => ({...prev, reserveOnlyAdvancement: checked}))}
                  className="data-[state=checked]:bg-teal-600"
            />
          </div>
        </CardContent>
      </Card>

      {/* Antecipação de Recebíveis */}
      <Card className="border-gray-200/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Antecipação de Recebíveis
          </CardTitle>
          <p className="text-sm text-gray-600">
            Veja e configure as permissões de antecipação das vendas realizadas com cartão de crédito
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Habilitar Antecipação:</Label>
                <Switch
                  checked={anticipation.enabled}
                  onCheckedChange={(checked) => setAnticipation(prev => ({...prev, enabled: checked}))}
              className="data-[state=checked]:bg-teal-600"
                />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Validação de Antecipação:</Label>
                <Select defaultValue="enviar-analise">
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="enviar-analise">Enviar para análise</SelectItem>
                    <SelectItem value="automatico">Automático</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Tipo de Antecipação:</Label>
                <Select defaultValue="somente-dias-uteis">
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="somente-dias-uteis">Somente dias úteis</SelectItem>
                    <SelectItem value="todos-dias">Todos os dias</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Taxa de antecipação:</Label>
                <Input defaultValue="% 4,99" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Mínimo de Dias Para Antecipar (D+X):</Label>
                <Input defaultValue="3" className="mt-1" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Volume Máximo Antecipável:</Label>
                <Input defaultValue="% 80,00" className="mt-1" />
              </div>
              
              <div>
                <Label className="text-sm font-medium">Tempo Entre Antecipações:</Label>
                <Input defaultValue="2" className="mt-1" />
                <p className="text-xs text-gray-500 mt-1">* Em minutos</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configurações adicionais */}
      <Card className="border-gray-200/50 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Configurações adicionais
          </CardTitle>
          <p className="text-sm text-gray-600">
            Veja e edite outras configurações do seu gateway
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Permitir editar razão social:</Label>
                <Switch
                  checked={additionalSettings.allowEditSocialReason}
                  onCheckedChange={(checked) => setAdditionalSettings(prev => ({...prev, allowEditSocialReason: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <p className="text-xs text-gray-500">Se ativado, seller pode alterar a razão social da empresa ao fazer cadastro</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Mostrar valor líquido das transações:</Label>
                <Switch
                  checked={additionalSettings.showLiquidValue}
                  onCheckedChange={(checked) => setAdditionalSettings(prev => ({...prev, showLiquidValue: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <p className="text-xs text-gray-500">Mostra taxa e o valor líquido na página de detalhes da transação</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Mostrar taxas de parcelamento:</Label>
                <Switch
                  checked={additionalSettings.showInstallmentRates}
                  onCheckedChange={(checked) => setAdditionalSettings(prev => ({...prev, showInstallmentRates: checked}))}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <p className="text-xs text-gray-500">Mostra taxas de parcelamento na página de taxas do seller</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modal de Alteração de Taxas */}
      <Dialog open={showTaxModal} onOpenChange={setShowTaxModal}>
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">
              Alterar Taxas dos Métodos de Pagamento
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-2">
              Edite as taxas de todas as formas de pagamento disponíveis
            </p>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto space-y-6 py-4">
            {/* Pix - Taxa Fixa e Variável na mesma linha */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium">Pix (Taxa Fixa):</Label>
                <Input defaultValue="R$ 1,79" className="mt-1" />
                <p className="text-xs text-gray-500 mt-1">Taxa da Adquirente: R$ 0,80</p>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Pix (Taxa Variável):</Label>
                <Input defaultValue="% 4,50" className="mt-1" />
                <p className="text-xs text-gray-500 mt-1">Taxa da Adquirente: 0,00%</p>
              </div>
            </div>

            {/* Boleto - Taxa Fixa e Variável na mesma linha */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium">Boleto (Taxa Fixa):</Label>
                <Input defaultValue="R$ 7,00" className="mt-1" />
                <p className="text-xs text-gray-500 mt-1">Taxa da Adquirente: R$ 0,00</p>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Boleto (Taxa Variável):</Label>
                <Input defaultValue="% 3,00" className="mt-1" />
                <p className="text-xs text-gray-500 mt-1">Taxa da Adquirente: 0,00%</p>
              </div>
            </div>

            {/* Cartão - Taxa Fixa e À Vista na mesma linha */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium">Cartão (Taxa Fixa):</Label>
                <Input defaultValue="R$ 3,59" className="mt-1" />
                <p className="text-xs text-gray-500 mt-1">Taxa da Adquirente: R$ 0,00</p>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Cartão (À Vista):</Label>
                <Input placeholder="%" className="mt-1" />
                <p className="text-xs text-gray-500 mt-1">Taxa da Adquirente: 2,50%</p>
              </div>
            </div>

            {/* Taxas de parcelamento organizadas */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900">Taxas de Parcelamento (2x a 12x)</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Array.from({ length: 11 }, (_, i) => {
                  const installments = i + 2;
                  let acquirerRate;
                  
                  // Definir taxas específicas para cada parcela
                  switch(installments) {
                    case 2: acquirerRate = "3,80"; break;
                    case 3: acquirerRate = "4,10"; break;
                    default: acquirerRate = (4.5 + ((installments - 4) * 0.2)).toFixed(2);
                  }
                  
                  return (
                    <div key={installments}>
                      <Label className="text-sm font-medium">Cartão ({installments}x):</Label>
                      <Input placeholder="%" className="mt-1" />
                      <p className="text-xs text-gray-500 mt-1">Taxa da Adquirente: {acquirerRate}%</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex justify-between p-6 border-t border-gray-200 bg-white">
            <Button 
              variant="outline"
              onClick={() => setShowTaxModal(false)}
            >
              Redefinir Todas as Empresas
            </Button>
            <Button 
              className="bg-teal-600 hover:bg-teal-700 text-white px-8"
              onClick={() => setShowTaxModal(false)}
            >
              Atualizar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}