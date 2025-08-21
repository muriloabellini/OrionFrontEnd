
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { RefreshCcw } from "lucide-react";

interface GenerateCredentialsDialogProps {
  isLoading: boolean;
  onGenerate: () => void;
}

export const GenerateCredentialsDialog = ({ isLoading, onGenerate }: GenerateCredentialsDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
        >
          Gerar credenciais
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white border border-gray-200">
        <DialogHeader>
          <DialogTitle className="text-gray-900">Gerar credenciais de API</DialogTitle>
        </DialogHeader>
        <div className="text-gray-700 my-4">
          Tem certeza que deseja gerar novas credenciais de API? 
          <p className="text-amber-600 mt-2 text-sm">
            Atenção: As credenciais anteriores serão invalidadas.
          </p>
        </div>
        <div className="flex justify-end gap-3 mt-4">
          <Button
            variant="outline"
            className="border-gray-200 text-gray-700 hover:bg-gray-50"
            onClick={() => {}}
          >
            Cancelar
          </Button>
          <Button
            className="bg-emerald-500 hover:bg-emerald-600 text-white"
            onClick={onGenerate}
            disabled={isLoading}
          >
            {isLoading ? (
              <RefreshCcw className="h-4 w-4 mr-2 animate-spin" />
            ) : null}
            {isLoading ? "Gerando..." : "Gerar"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
