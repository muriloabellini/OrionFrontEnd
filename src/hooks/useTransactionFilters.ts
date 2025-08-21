
import { useState, useMemo } from "react";

interface Transaction {
  id: string;
  date: string;
  method: string;
  amount: string;
  status: string;
  document: string;
  end2end: string;
  reference: string;
  cliente?: string;
}

export const useTransactionFilters = (transactions: Transaction[]) => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [methodFilter, setMethodFilter] = useState("all");
  const [parcelasFilter, setParcelasFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesStatus =
        statusFilter === "all" || transaction.status === statusFilter;
      const matchesMethod =
        methodFilter === "all" || transaction.method === methodFilter;
      const matchesParcelas =
        parcelasFilter === "all" || true; // For now, accept all since we don't have parcelas data
      const matchesSearch = 
        searchTerm === "" ||
        transaction.document.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.end2end.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.reference.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesStatus && matchesMethod && matchesParcelas && matchesSearch;
    });
  }, [transactions, statusFilter, methodFilter, parcelasFilter, searchTerm]);

  return {
    statusFilter,
    setStatusFilter,
    methodFilter,
    setMethodFilter,
    parcelasFilter,
    setParcelasFilter,
    searchTerm,
    setSearchTerm,
    filteredTransactions,
  };
};
