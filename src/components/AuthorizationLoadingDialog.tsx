
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface AuthorizationLoadingDialogProps {
  isOpen: boolean;
}

const AuthorizationLoadingDialog = ({ isOpen }: AuthorizationLoadingDialogProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md bg-white text-gray-900 border-gray-200">
        <DialogHeader className="text-center space-y-4">
          {/* Warning Icon */}
          <div className="mx-auto w-16 h-16 bg-gray-500 rounded-full flex items-center justify-center">
            <div className="text-white text-2xl font-bold">!</div>
          </div>

          <div className="space-y-2">
            <DialogTitle className="text-xl font-bold text-gray-900">
              Aguardando Autorização
            </DialogTitle>
            <p className="text-sm text-gray-600">
              A autorização do pagamento deve ser feita através do aplicativo móvel.
            </p>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default AuthorizationLoadingDialog;
