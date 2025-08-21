
import { useState } from "react";
import { CreatePaymentLinkDialog } from "@/components/payment-links/CreatePaymentLinkDialog";
import { PaymentLinkCard } from "@/components/payment-links/PaymentLinkCard";
import { PaymentLinkDetailsDialog } from "@/components/payment-links/PaymentLinkDetailsDialog";

interface PaymentLink {
  id: string;
  description: string;
  amount: string;
  methods: string[];
  url: string;
}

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

const PaymentLinks = () => {
  const [links, setLinks] = useState<PaymentLink[]>([
    {
      id: "1",
      description: "Produto A",
      amount: "R$ 100,00",
      methods: ["PIX", "Cartão"],
      url: "https://pay.example.com/abc123",
    },
  ]);

  const [selectedLink, setSelectedLink] = useState<PaymentLink | null>(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);

  const handleCreateLink = (data: PaymentLinkFormData) => {
    console.log("Creating payment link:", data);
    // Here you would typically send the data to your backend
  };

  const handleCopyLink = (link: PaymentLink) => {
    navigator.clipboard.writeText(link.url);
    console.log("Link copied:", link.url);
  };

  const handleViewDetails = (link: PaymentLink) => {
    setSelectedLink(link);
    setIsDetailsDialogOpen(true);
  };

  const handleSaveDetails = (data: PaymentLinkFormData) => {
    console.log("Saving payment link details:", data);
    // Here you would typically send the updated data to your backend
    setIsDetailsDialogOpen(false);
    setSelectedLink(null);
  };

  const handleCloseDetails = () => {
    setIsDetailsDialogOpen(false);
    setSelectedLink(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Links de Pagamento
          </h1>
          <p className="text-gray-600 mt-2">Gerencie seus links de pagamento</p>
        </div>

        <CreatePaymentLinkDialog onCreateLink={handleCreateLink} />
      </div>

      <div className="grid gap-6">
        {links.map((link) => (
          <PaymentLinkCard 
            key={link.id} 
            link={link}
            onCopyLink={handleCopyLink}
            onViewDetails={handleViewDetails}
          />
        ))}
      </div>

      <PaymentLinkDetailsDialog
        link={selectedLink}
        isOpen={isDetailsDialogOpen}
        onClose={handleCloseDetails}
        onSave={handleSaveDetails}
      />
    </div>
  );
};

export default PaymentLinks;
