
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useState } from "react";
import AuthorizationLoadingDialog from "./AuthorizationLoadingDialog";

interface TwoFactorAuthDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (code: string) => void;
}

const TwoFactorAuthDialog = ({ isOpen, onClose, onConfirm }: TwoFactorAuthDialogProps) => {
  const [code, setCode] = useState("");
  const [showAuthLoading, setShowAuthLoading] = useState(false);

  const handleConfirm = () => {
    if (code.length === 6) {
      setShowAuthLoading(true);
      // Simulate authorization process
      setTimeout(() => {
        setShowAuthLoading(false);
        onConfirm(code);
      }, 3000); // Show loading for 3 seconds
    }
  };

  const handlePaste = () => {
    // Simulate paste functionality
    navigator.clipboard.readText().then(text => {
      if (text && /^\d{6}$/.test(text)) {
        setCode(text);
      }
    });
  };

  return (
    <>
      <Dialog open={isOpen && !showAuthLoading} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md bg-white text-gray-900 border-gray-200">
          <DialogHeader className="text-center space-y-4">
            {/* Security Icon */}
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 bg-gray-600 rounded-full relative">
                <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"></div>
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-2 bg-white rounded-sm flex items-center justify-center">
                  <div className="flex space-x-0.5">
                    <div className="w-0.5 h-0.5 bg-gray-600 rounded-full"></div>
                    <div className="w-0.5 h-0.5 bg-gray-600 rounded-full"></div>
                    <div className="w-0.5 h-0.5 bg-gray-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <DialogTitle className="text-xl font-bold text-gray-900">
                AUTENTICAÇÃO DE DOIS FATORES
              </DialogTitle>
              <p className="text-sm text-gray-600">
                Digite o código do seu aplicativo de autenticação.
              </p>
            </div>
          </DialogHeader>

          <div className="space-y-6 pt-4">
            {/* OTP Input */}
            <div className="flex justify-center">
              <InputOTP
                maxLength={6}
                value={code}
                onChange={(value) => setCode(value)}
                className="gap-2"
              >
                <InputOTPGroup className="gap-2">
                  <InputOTPSlot 
                    index={0} 
                    className="w-12 h-12 border-2 border-gray-300 rounded-lg text-lg font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-200" 
                  />
                  <InputOTPSlot 
                    index={1} 
                    className="w-12 h-12 border-2 border-gray-300 rounded-lg text-lg font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-200" 
                  />
                  <InputOTPSlot 
                    index={2} 
                    className="w-12 h-12 border-2 border-gray-300 rounded-lg text-lg font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-200" 
                  />
                  <InputOTPSlot 
                    index={3} 
                    className="w-12 h-12 border-2 border-gray-300 rounded-lg text-lg font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-200" 
                  />
                  <InputOTPSlot 
                    index={4} 
                    className="w-12 h-12 border-2 border-gray-300 rounded-lg text-lg font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-200" 
                  />
                  <InputOTPSlot 
                    index={5} 
                    className="w-12 h-12 border-2 border-gray-300 rounded-lg text-lg font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-200" 
                  />
                </InputOTPGroup>
              </InputOTP>
            </div>

            {/* Paste Button */}
            <div className="flex justify-end">
              <Button
                variant="ghost"
                onClick={handlePaste}
                className="text-sm text-gray-600 hover:text-gray-900 p-0 h-auto font-normal"
              >
                Colar 📋
              </Button>
            </div>

            {/* Action Button */}
            <Button
              onClick={handleConfirm}
              disabled={code.length !== 6}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 h-12 text-sm rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Autenticar
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <AuthorizationLoadingDialog isOpen={showAuthLoading} />
    </>
  );
};

export default TwoFactorAuthDialog;
