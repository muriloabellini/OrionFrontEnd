import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApiCredentialsSection } from "@/components/credentials/ApiCredentialsSection";
import { PermissionsSection } from "@/components/credentials/PermissionsSection";
import { LimitsSection } from "@/components/credentials/LimitsSection";
import { FeesSection } from "@/components/credentials/FeesSection";
import { WebhookSection } from "@/components/credentials/WebhookSection";

const Credentials = () => {
  const [apiKey, setApiKey] = useState("");
  const [apiSecret, setApiSecret] = useState("");
  const [showApiSecret, setShowApiSecret] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateCredentials = async () => {
    setIsLoading(true);
    // Simular geração de credenciais
    setTimeout(() => {
      setApiKey("orion_pk_" + Math.random().toString(36).substring(2, 15));
      setApiSecret("orion_sk_" + Math.random().toString(36).substring(2, 15));
      setIsLoading(false);
    }, 2000);
  };

  const handleCopyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    // Toast notification would go here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Configurações</h1>
          <p className="text-gray-600">Gerencie suas credenciais, permissões e configurações da conta</p>
        </div>

        <Tabs defaultValue="credentials" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8 bg-emerald-50">
            <TabsTrigger value="credentials" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">Credenciais API</TabsTrigger>
            <TabsTrigger value="permissions" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">Permissões</TabsTrigger>
            <TabsTrigger value="limits" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">Limites</TabsTrigger>
            <TabsTrigger value="fees" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">Taxas</TabsTrigger>
            <TabsTrigger value="webhook" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">Webhook</TabsTrigger>
          </TabsList>

          <TabsContent value="credentials">
            <ApiCredentialsSection
              apiKey={apiKey}
              apiSecret={apiSecret}
              showApiSecret={showApiSecret}
              isLoading={isLoading}
              onToggleSecretVisibility={() => setShowApiSecret(!showApiSecret)}
              onGenerateCredentials={handleGenerateCredentials}
              onCopyToClipboard={handleCopyToClipboard}
            />
          </TabsContent>

          <TabsContent value="permissions">
            <PermissionsSection />
          </TabsContent>

          <TabsContent value="limits">
            <LimitsSection />
          </TabsContent>

          <TabsContent value="fees">
            <FeesSection />
          </TabsContent>

          <TabsContent value="webhook">
            <WebhookSection />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Credentials;