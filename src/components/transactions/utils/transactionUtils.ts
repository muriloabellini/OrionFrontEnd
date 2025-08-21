
export const getStatusColor = (status: string) => {
  switch (status) {
    case "Aprovado":
    case "Pago":
      return "bg-green-100 text-green-700 border-green-200";
    case "Pendente":
      return "bg-yellow-100 text-yellow-700 border-yellow-200";
    case "Reembolsado":
    case "Recusado":
      return "bg-red-100 text-red-700 border-red-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

export const getPaymentMethodColor = (method: string) => {
  switch (method.toLowerCase()) {
    case "pix":
      return "bg-orange-500";
    case "cartão":
      return "bg-purple-500";
    case "boleto":
      return "bg-gray-500";
    default:
      return "bg-gray-500";
  }
};

export const formatAmount = (amount: string) => {
  // Remove R$ and extract the numeric value
  const numericAmount = amount.replace('R$', '').replace(',', '.').trim();
  const value = parseFloat(numericAmount);
  return {
    main: `R$ ${Math.floor(value)}`,
    cents: `,${(value % 1).toFixed(2).split('.')[1]}`
  };
};

export const getClientInitials = (clientName: string) => {
  if (!clientName) return "CL";
  const names = clientName.split(" ");
  if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
  return (names[0][0] + names[names.length - 1][0]).toUpperCase();
};

export const truncateEnd2End = (end2end: string) => {
  return end2end.length > 8 ? `${end2end.substring(0, 8)}...` : end2end;
};
