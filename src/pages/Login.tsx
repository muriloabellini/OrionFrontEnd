import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Eye, EyeOff, Shield, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Validações
    if (!email || !password) {
      setError("Por favor, preencha todos os campos");
      setIsLoading(false);
      return;
    }

    if (!email.includes("@")) {
      setError("Por favor, insira um e-mail válido");
      setIsLoading(false);
      return;
    }

    // Simulação de loading
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Tentar fazer login usando o contexto
    const success = await login(email, password);
    
    if (success) {
      navigate("/");
    } else {
      setError("Credenciais inválidas. Verifique seu e-mail e senha.");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo e Header */}
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center">
            <div className="p-4 bg-primary rounded-full shadow-lg">
              <Building2 className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-gray-900">
              Orion Bank
            </h1>
            <p className="text-sm text-gray-600">
              Finance
            </p>
          </div>
        </div>

        {/* Card de Login */}
        <Card className="border-0 shadow-xl bg-white">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Campo de E-mail */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700 block">
                  E-MAIL
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder=""
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-gray-50 border-gray-200 rounded-lg text-base focus:border-primary focus:ring-primary"
                  required
                />
              </div>

              {/* Campo de Senha */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700 block">
                  SENHA
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-gray-50 border-gray-200 rounded-lg text-base pr-10 focus:border-primary focus:ring-primary"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-12 px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-500" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-500" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Erro */}
              {error && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertDescription className="text-red-600 text-sm">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {/* Botão de Login */}
              <Button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg text-base"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Entrando...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span>Entrar</span>
                  </div>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer com termos */}
        <div className="text-center text-xs text-gray-500 mt-8">
          Ao acessar a conta, você concorda com os nossos{" "}
          <button className="underline hover:text-gray-700 transition-colors">
            termos de uso
          </button>
          .
        </div>

        {/* Credenciais de Teste (apenas para desenvolvimento) */}
        <div className="mt-8 p-4 bg-gray-100 rounded-lg border border-gray-200 text-xs">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-3 w-3 text-gray-600" />
            <span className="font-medium text-gray-800">Credenciais de Teste:</span>
          </div>
          <div className="space-y-1 text-gray-600">
            <div>
              <strong className="text-gray-800">Admin:</strong> admin@orionbank.com / admin123
            </div>
            <div>
              <strong className="text-gray-800">Cliente:</strong> cliente@orionbank.com / cliente123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;