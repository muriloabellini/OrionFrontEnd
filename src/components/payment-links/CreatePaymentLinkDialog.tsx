
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Plus } from "lucide-react";
import { PaymentLinkForm } from "./PaymentLinkForm";
import { useState } from "react";

interface PaymentLinkFormData {
  name: string;
  product: string;
  value: string;
  description: string;
  paymentMethods: {
    pix: boolean;
    card: boolean;
    boleto: boolean;
  };
  requestAddress: boolean;
  active: boolean;
  linkColor: string;
  isSubscription: boolean;
}

interface CreatePaymentLinkDialogProps {
  onCreateLink: (data: PaymentLinkFormData) => void;
}

export const CreatePaymentLinkDialog = ({ onCreateLink }: CreatePaymentLinkDialogProps) => {
  const [isActive, setIsActive] = useState(true);

  const handleCreateLink = (data: PaymentLinkFormData) => {
    onCreateLink({ ...data, active: isActive });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white transition-all duration-300">
          <Plus className="w-4 h-4" />
          Novo Link
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white border-2 border-gray-200 max-w-3xl w-[85vw] max-h-[90vh] overflow-hidden p-8">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-gray-900 text-xl font-semibold">
              Criar Novo Link
            </DialogTitle>
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700">Ativo</span>
              <Switch 
                checked={isActive}
                onCheckedChange={setIsActive}
                className="data-[state=checked]:bg-teal-600"
              />
              <span className="text-sm text-gray-700">
                {isActive ? "Ativo" : "Inativo"}
              </span>
            </div>
          </div>
        </DialogHeader>
        <PaymentLinkForm onSubmit={handleCreateLink} activeState={isActive} />
      </DialogContent>
    </Dialog>
  );
};
