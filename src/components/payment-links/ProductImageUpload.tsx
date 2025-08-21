
import { Upload } from "lucide-react";

export const ProductImageUpload = () => {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-2 block">Imagem do Produto (opcional)</label>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
        <span className="text-gray-600 font-medium">Selecionar Imagem</span>
      </div>
    </div>
  );
};
