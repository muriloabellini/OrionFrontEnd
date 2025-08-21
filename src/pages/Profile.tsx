import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, Mail, Lock } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

const Profile = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Perfil</h1>
        <p className="text-gray-600 mt-2">Informações da sua conta</p>
      </div>

      <Card className="bg-white">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl text-gray-900">Informações</CardTitle>
          <CardDescription>Dados da empresa</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-700">Razão Social</label>
              <p className="text-gray-900 mt-1 font-medium">Neopag Intermediacoes LTDA</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700">Nome Fantasia</label>
              <p className="text-gray-900 mt-1 font-medium">Neopag Intermediacoes</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700">Fundação</label>
              <p className="text-gray-900 mt-1 font-medium">-</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700">CNPJ</label>
              <p className="text-gray-900 mt-1 font-medium">59.976.440/0001-21</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700">Tipo</label>
              <p className="text-gray-900 mt-1 font-medium">Pessoa Jurídica</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700">Faturamento</label>
              <p className="text-gray-900 mt-1 font-medium">-</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Contatos</CardTitle>
          <CardDescription>Informações de contato</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-gray-600" />
                <label className="text-sm font-medium text-gray-700">TELEFONE</label>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                  Principal
                </span>
              </div>
              <p className="text-gray-900">(31) 99646-2473</p>
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4 text-gray-600" />
                <label className="text-sm font-medium text-gray-700">E-MAIL</label>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                  Principal
                </span>
              </div>
              <p className="text-gray-900">contato.masterpagamentos@gmail.com</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Senha</CardTitle>
          <CardDescription>
            Caso deseje alterar sua senha, você pode fazer por aqui. Clique em{" "}
            <span className="font-medium">Alterar senha</span>, digite a nova senha e clique em salvar.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div>
              <Label htmlFor="validation-code" className="text-sm font-medium text-gray-700">
                Código de validação <span className="text-red-500">*</span>
              </Label>
              <div className="flex items-center gap-4 mt-2">
                <InputOTP maxLength={6}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
                <Button variant="outline" size="sm">
                  ENVIAR
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="new-password" className="text-sm font-medium text-gray-700">
                Senha <span className="text-red-500">*</span>
              </Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="new-password"
                  type="password"
                  placeholder="Digite sua senha"
                  className="pl-10"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Tamanho mínimo: 6 caracteres</p>
            </div>

            <div>
              <Label htmlFor="confirm-password" className="text-sm font-medium text-gray-700">
                Repetir senha <span className="text-red-500">*</span>
              </Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="Digite a senha novamente"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Lock className="w-4 h-4 mr-2" />
                Alterar senha
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;
