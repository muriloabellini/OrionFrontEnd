
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Eye, EyeOff } from "lucide-react";
import { GenerateCredentialsDialog } from "./GenerateCredentialsDialog";

interface ApiCredentialsSectionProps {
  apiKey: string;
  apiSecret: string;
  showApiSecret: boolean;
  isLoading: boolean;
  onToggleSecretVisibility: () => void;
  onGenerateCredentials: () => void;
  onCopyToClipboard: (text: string, type: string) => void;
}

export const ApiCredentialsSection = ({
  apiKey,
  apiSecret,
  showApiSecret,
  isLoading,
  onToggleSecretVisibility,
  onGenerateCredentials,
  onCopyToClipboard
}: ApiCredentialsSectionProps) => {
  return (
    <Card className="border-0 p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Credenciais de API</h2>
        <GenerateCredentialsDialog 
          isLoading={isLoading}
          onGenerate={onGenerateCredentials}
        />
      </div>
      <p className="text-gray-600 mb-4 text-sm">
        Utilize estas credenciais para integrar com nossa API. Mantenha-as em local seguro.
      </p>
      <div className="space-y-4">
        <div>
          <Label className="text-gray-700">API Key</Label>
          <div className="flex mt-1">
            <Input 
              value={apiKey} 
              readOnly
              placeholder="Gere suas credenciais para obter sua API Key"
              className="bg-white border-gray-200 text-gray-900 rounded-r-none"
            />
            <Button
              variant="outline"
              className="border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-l-none"
              onClick={() => onCopyToClipboard(apiKey, "API Key")}
              disabled={!apiKey}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div>
          <Label className="text-gray-700">API Secret</Label>
          <div className="flex mt-1">
            <Input 
              type={showApiSecret ? "text" : "password"} 
              value={apiSecret} 
              readOnly
              placeholder="Gere suas credenciais para obter seu API Secret"
              className="bg-white border-gray-200 text-gray-900 rounded-r-none"
            />
            <Button
              variant="outline"
              className="border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-none border-r-0 border-l-0"
              onClick={onToggleSecretVisibility}
              disabled={!apiSecret}
            >
              {showApiSecret ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="outline"
              className="border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-l-none"
              onClick={() => onCopyToClipboard(apiSecret, "API Secret")}
              disabled={!apiSecret}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};
