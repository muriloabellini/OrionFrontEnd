import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { AdminSidebar } from "@/components/admin-sidebar";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";
import { AccountMenu } from "@/components/account-menu";
import Index from "./pages/Index";
import Transactions from "./pages/Transactions";
import TransactionDetails from "./pages/TransactionDetails";
import PaymentLinks from "./pages/PaymentLinks";
import Credentials from "./pages/Credentials";
import NotFound from "./pages/NotFound";
import Statement from "./pages/Statement";
import Refunds from "./pages/Refunds";
import Transfers from "./pages/Transfers";
import PixTransfer from "./pages/PixTransfer";
import InfractionDetails from "./pages/InfractionDetails";
import Advances from "./pages/Advances";
import Subscriptions from "./pages/Subscriptions";
import Profile from "./pages/Profile";
import Security from "./pages/Security";
import Login from "./pages/Login";
import PainelAdmin from "./pages/PainelAdmin";
import Withdrawals from "./pages/Withdrawals";
import AdminUsers from "./pages/AdminUsers";
import AdminSystem from "./pages/AdminSystem";
import KycRequests from "./pages/KycRequests";
import AllCompanies from "./pages/AllCompanies";
import AllWithdrawals from "./pages/AllWithdrawals";
import AllAdvancements from "./pages/AllAdvancements";
import PeriodBilling from "./pages/PeriodBilling";
import CompanyBilling from "./pages/CompanyBilling";
import CompanyProfit from "./pages/CompanyProfit";
import AcquirerBilling from "./pages/AcquirerBilling";
import Announcements from "./pages/Announcements";
import Acquirers from "./pages/Acquirers";
import Baas from "./pages/Baas";
import Caas from "./pages/Caas";
import Configuracoes from "./pages/Configuracoes";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Rota isolada de login sem layout */}
            <Route path="/login" element={<Login />} />
            
            {/* Rotas do painel admin com layout específico */}
            <Route path="/admin/*" element={
              <SidebarProvider defaultOpen={true}>
                <div className="min-h-screen flex w-full bg-gray-50">
                  <AdminSidebar />
                  <div className="flex-1">
                    <header className="h-16 px-8 flex items-center justify-between bg-gray-50">
                      <div className="flex items-center gap-4">
                        <SidebarTrigger className="text-gray-600 hover:text-gray-900 hover:bg-gray-100" />
                      </div>
                      <div className="flex items-center gap-4">
                        <AccountMenu />
                      </div>
                    </header>
                    <main className="p-4 md:p-8 bg-gray-50 min-h-[calc(100vh-4rem)] animate-fadeIn">
                      <Routes>
                        <Route path="/" element={<PainelAdmin />} />
                        <Route path="/kyc-requests" element={<KycRequests />} />
                        <Route path="/empresas" element={<AllCompanies />} />
                        <Route path="/transacoes" element={<Transactions />} />
                        <Route path="/saques" element={<AllWithdrawals />} />
                        <Route path="/antecipacoes" element={<AllAdvancements />} />
                        <Route path="/faturamento-periodo" element={<PeriodBilling />} />
                        <Route path="/faturamento-empresa" element={<CompanyBilling />} />
                        <Route path="/lucro-empresa" element={<CompanyProfit />} />
                        <Route path="/faturamento-adquirente" element={<AcquirerBilling />} />
                        <Route path="/anuncios" element={<Announcements />} />
                        <Route path="/users" element={<AdminUsers />} />
                        <Route path="/system" element={<AdminSystem />} />
                        <Route path="/system/adquirentes" element={<Acquirers />} />
                        <Route path="/system/baas" element={<Baas />} />
                        <Route path="/system/caas" element={<Caas />} />
                        <Route path="/system/configuracoes" element={<Configuracoes />} />
                      </Routes>
                    </main>
                  </div>
                </div>
              </SidebarProvider>
            } />
            
            {/* Rotas com layout padrão */}
            <Route path="/*" element={
              <SidebarProvider defaultOpen={true}>
                <div className="min-h-screen flex w-full bg-gray-50">
                  <AppSidebar />
                  <div className="flex-1">
                    <header className="h-16 px-8 flex items-center justify-between bg-gray-50">
                      <div className="flex items-center gap-4">
                        <SidebarTrigger className="text-gray-600 hover:text-gray-900 hover:bg-gray-100" />
                      </div>
                      <div className="flex items-center gap-4">
                        <AccountMenu />
                      </div>
                    </header>
                    <main className="p-4 md:p-8 bg-gray-50 min-h-[calc(100vh-4rem)] animate-fadeIn">
                      <Routes>
                        <Route path="/usuario/*" element={
                          <Routes>
                            <Route path="/" element={<Index />} />
                            <Route path="/profile" element={<Profile />} />
                            <Route path="/security" element={<Security />} />
                            <Route path="/transactions" element={<Transactions />} />
                            <Route path="/transactions/:id" element={<TransactionDetails />} />
                            <Route path="/transfers" element={<Transfers />} />
                            <Route path="/pix-transfer" element={<PixTransfer />} />
                            <Route path="/advances" element={<Advances />} />
                            <Route path="/subscriptions" element={<Subscriptions />} />
                            <Route path="/refunds" element={<Refunds />} />
                            <Route path="/infraction/:id" element={<InfractionDetails />} />
                            <Route path="/statement" element={<Statement />} />
                            <Route path="/payment-links" element={<PaymentLinks />} />
                            <Route path="/credentials" element={<Credentials />} />
                            <Route path="/withdrawals" element={<Withdrawals />} />
                          </Routes>
                        } />
                        <Route path="/" element={<Index />} />
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </main>
                  </div>
                </div>
              </SidebarProvider>
            } />
          </Routes>
        </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
