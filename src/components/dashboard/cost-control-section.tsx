import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CostItemProps {
  label: string;
  value: string;
  isNegative?: boolean;
  isSubtotal?: boolean;
  isTotal?: boolean;
}

const CostItem = ({ label, value, isNegative = false, isSubtotal = false, isTotal = false }: CostItemProps) => {
  return (
    <div className={`flex justify-between items-center py-2 px-4 ${
      isSubtotal ? 'border-t border-gray-200 bg-gray-50' : ''
    } ${isTotal ? 'border-t-2 border-green-500 bg-green-50 font-bold' : ''}`}>
      <span className={`${isSubtotal || isTotal ? 'font-semibold' : ''} text-gray-700`}>
        {label}
      </span>
      <span className={`${isNegative ? 'text-red-600' : 'text-gray-900'} ${
        isSubtotal || isTotal ? 'font-semibold' : ''
      } ${isTotal ? 'text-green-700 text-lg' : ''}`}>
        {isNegative && value !== 'R$ 0,00' ? '- ' : ''}{value}
      </span>
    </div>
  );
};

interface CostSectionProps {
  title: string;
  items: CostItemProps[];
  subtotal: string;
}

const CostSection = ({ title, items, subtotal }: CostSectionProps) => {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-3 px-4">{title}</h3>
      <div className="space-y-1">
        {items.map((item, index) => (
          <CostItem key={index} {...item} />
        ))}
        <CostItem label="Subtotal" value={subtotal} isSubtotal />
      </div>
    </div>
  );
};

export const CostControlSection = () => {
  const adquirenciaData = [
    { label: "Faturamento", value: "R$ 188.217,12" },
    { label: "Pré-Chargeback", value: "R$ 155.085,00" },
    { label: "Taxas das Adquirentes", value: "R$ 73.014,61", isNegative: true },
  ];

  const bankingData = [
    { label: "Taxas de Saque Fiat", value: "R$ 14.994,51" },
    { label: "Taxas de Saque Cripto", value: "R$ 0,00" },
    { label: "Taxas de Antecipações", value: "R$ 24.089,20" },
    { label: "Taxas de BaaS", value: "R$ 4.200,90", isNegative: true },
    { label: "Taxas de CaaS", value: "R$ 0,00", isNegative: true },
  ];

  const extensoesData = [
    { label: "Taxas de Antifraude", value: "R$ 0,00", isNegative: true },
    { label: "Taxas de Pré-Chargeback", value: "R$ 0,00", isNegative: true },
    { label: "Taxas de KYC", value: "R$ 0,00", isNegative: true },
  ];

  const shieldTechData = [
    { label: "Taxas", value: "R$ 25.427,85", isNegative: true },
  ];

  return (
    <Card className="border-0 shadow-md bg-white h-fit">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold text-gray-900 flex items-center gap-2">
          <div className="w-1 h-4 bg-green-500 rounded-full"></div>
          Faturamento
        </CardTitle>
        <p className="text-xs text-gray-500">Entradas, taxas e faturas.</p>
      </CardHeader>
      <CardContent className="p-0 text-xs">
        <div className="space-y-0">
          <div className="mb-3">
            <h3 className="text-sm font-medium text-gray-900 mb-2 px-4">Adquirência</h3>
            <div className="space-y-1">
              {adquirenciaData.map((item, index) => (
                <CostItem key={index} {...item} />
              ))}
              <CostItem label="Subtotal" value="R$ 270.287,51" isSubtotal />
            </div>
          </div>
          
          <div className="mb-3">
            <h3 className="text-sm font-medium text-gray-900 mb-2 px-4">Banking</h3>
            <div className="space-y-1">
              {bankingData.map((item, index) => (
                <CostItem key={index} {...item} />
              ))}
              <CostItem label="Subtotal" value="R$ 34.882,81" isSubtotal />
            </div>
          </div>
          
          <div className="mb-3">
            <h3 className="text-sm font-medium text-gray-900 mb-2 px-4">Extensões</h3>
            <div className="space-y-1">
              {extensoesData.map((item, index) => (
                <CostItem key={index} {...item} />
              ))}
              <CostItem label="Subtotal" value="R$ 0,00" isSubtotal />
            </div>
          </div>
          
          <div className="mb-3">
            <h3 className="text-sm font-medium text-gray-900 mb-2 px-4">Cobranças da ShieldTech</h3>
            <div className="space-y-1">
              {shieldTechData.map((item, index) => (
                <CostItem key={index} {...item} />
              ))}
            </div>
          </div>
          
          <div className="mt-4">
            <CostItem 
              label="Lucro Total" 
              value="R$ 279.742,47" 
              isTotal 
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};