
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface FormFieldsSectionProps {
  formData: {
    name: string;
    product: string;
    value: string;
    description: string;
  };
  onInputChange: (field: string, value: string) => void;
}

export const FormFieldsSection = ({ formData, onInputChange }: FormFieldsSectionProps) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">Nome</label>
        <Input 
          placeholder="Digite o nome do link" 
          className="bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500"
          value={formData.name}
          onChange={(e) => onInputChange('name', e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">Produto</label>
        <Input 
          placeholder="Digite o nome do produto" 
          className="bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500"
          value={formData.product}
          onChange={(e) => onInputChange('product', e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">Valor</label>
        <Input 
          placeholder="R$ 0,00" 
          className="bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500"
          value={formData.value}
          onChange={(e) => onInputChange('value', e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">Descrição</label>
        <Textarea 
          placeholder="Digite a descrição" 
          className="bg-white border-gray-300 text-gray-900 min-h-[80px] focus:border-blue-500 focus:ring-blue-500"
          value={formData.description}
          onChange={(e) => onInputChange('description', e.target.value)}
        />
      </div>
    </div>
  );
};
