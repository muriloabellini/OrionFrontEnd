
import { getClientInitials } from "../utils/transactionUtils";

interface ClientCellProps {
  cliente?: string;
  document: string;
}

export const ClientCell = ({ cliente, document }: ClientCellProps) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
        <span className="text-gray-600 font-medium text-sm">
          {getClientInitials(cliente || "Cliente")}
        </span>
      </div>
      <div>
        <div className="font-medium text-gray-900 text-sm">
          {cliente || "Nome do Cliente"}
        </div>
        <div className="text-gray-500 text-xs">
          {document}
        </div>
      </div>
    </div>
  );
};
