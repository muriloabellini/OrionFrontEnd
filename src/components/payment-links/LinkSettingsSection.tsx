
import { Switch } from "@/components/ui/switch";
import { ColorPicker } from "./ColorPicker";

interface LinkSettingsSectionProps {
  requestAddress: boolean;
  active?: boolean;
  linkColor: string;
  onInputChange: (field: string, value: any) => void;
  hideActive?: boolean;
}

export const LinkSettingsSection = ({ 
  requestAddress, 
  active, 
  linkColor, 
  onInputChange,
  hideActive = false
}: LinkSettingsSectionProps) => {
  return (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-medium text-gray-700 mb-3 block">Solicitar Endereço</label>
        <div className="flex items-center space-x-3">
          <Switch 
            checked={requestAddress}
            onCheckedChange={(checked) => onInputChange('requestAddress', checked)}
            className="data-[state=checked]:bg-teal-600"
          />
          <span className="text-sm text-gray-700">
            {requestAddress ? "Sim" : "Não"}
          </span>
        </div>
      </div>

      {!hideActive && active !== undefined && (
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">Ativo</label>
          <div className="flex items-center space-x-3">
            <Switch 
              checked={active}
              onCheckedChange={(checked) => onInputChange('active', checked)}
              className="data-[state=checked]:bg-teal-600"
            />
            <span className="text-sm text-gray-700">
              {active ? "Ativo" : "Inativo"}
            </span>
          </div>
        </div>
      )}

      <div>
        <label className="text-sm font-medium text-gray-700 mb-3 block">Cor do Link</label>
        <ColorPicker 
          color={linkColor}
          onChange={(color) => onInputChange('linkColor', color)}
        />
      </div>
    </div>
  );
};
