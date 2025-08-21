
import { 
  Home, 
  FileText,
  ArrowRightLeft,
  QrCode,
  Settings,
  Ban,
  CreditCard,
  RefreshCw,
  LogOut,
  Shield,
  Server
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarRail,
  SidebarFooter
} from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useNavigate, useLocation } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";
import { CompanyPopover } from "@/components/company-popover";
import { useAuth } from "@/contexts/AuthContext";

const menuItems = [
  {
    title: "Página Inicial",
    url: "/usuario",
    icon: Home,
  },
  {
    title: "Transações",
    url: "/usuario/transactions",
    icon: CreditCard,
  },
  {
    title: "Extrato",
    url: "/usuario/statement",
    icon: FileText,
  },
  {
    title: "Transferências",
    url: "/usuario/transfers",
    icon: ArrowRightLeft,
  },
  {
    title: "Antecipações",
    url: "/usuario/advances",
    icon: CreditCard,
  },
  {
    title: "Assinaturas",
    url: "/usuario/subscriptions",
    icon: RefreshCw,
  },
  {
    title: "Links de Pagamento",
    url: "/usuario/payment-links",
    icon: QrCode,
  },
  {
    title: "Bloqueios Cautelares",
    url: "/usuario/refunds",
    icon: Ban,
  },
  {
    title: "Configurações",
    url: "/usuario/credentials",
    icon: Settings,
  },
];

export function AppSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCompanyPopoverOpen, setIsCompanyPopoverOpen] = useState(false);
  const { isAdmin } = useAuth();

  // Itens administrativos que só aparecem para admins
  const adminItems = [
    {
      title: "Painel Admin",
      url: "/admin",
      icon: Shield,
    },
  ];

  // Combinar itens regulares com itens admin se for admin
  const allMenuItems = isAdmin ? [...menuItems, ...adminItems] : menuItems;

  const handleCompanyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsCompanyPopoverOpen(true);
  };

  const isActiveRoute = (url: string) => {
    return location.pathname === url;
  };

  return (
    <Sidebar className="border-r border-gray-200/50" collapsible="icon">
      <SidebarHeader className="p-6 border-b border-gray-100/80">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-xl">Or</span>
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <h2 className="text-xl font-bold text-gray-900">Orion Bank</h2>
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">FINANCE v1.76.11</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-2">
        <ScrollArea className="h-full pr-2">
          <div className="p-2">
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                  {allMenuItems.map((item) => {
                    const isActive = isActiveRoute(item.url);
                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          onClick={() => navigate(item.url)}
                          className={`flex items-center gap-3 px-3 py-4 rounded-xl transition-all duration-200 group w-full text-left border hover:shadow-sm active:scale-[0.99] ${
                            isActive 
                              ? 'bg-white text-gray-900 border-gray-200 shadow-sm font-semibold' 
                              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50/80 border-transparent hover:border-gray-100'
                          }`}
                          tooltip={item.title}
                          size="lg"
                        >
                          <div className={`w-6 h-6 flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                            isActive 
                              ? 'bg-teal-100 rounded-md' 
                              : ''
                          }`}>
                            <item.icon className={`w-4 h-4 transition-all duration-200 ${
                              isActive 
                                ? 'text-teal-600' 
                                : 'text-teal-600 group-hover:text-teal-700'
                            }`} />
                          </div>
                          <span className="font-medium text-sm group-data-[collapsible=icon]:hidden whitespace-nowrap overflow-hidden text-ellipsis">
                            {item.title}
                          </span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </div>
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-gray-100/80">
        <CompanyPopover 
          open={isCompanyPopoverOpen} 
          onOpenChange={setIsCompanyPopoverOpen}
        >
          <div>
            <div className="group-data-[collapsible=icon]:hidden">
              <button 
                onClick={handleCompanyClick}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors w-full text-left"
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-teal-100 text-teal-700 text-sm font-medium">
                    NL
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">
                    Neopag Intermediacoes LTDA
                  </p>
                </div>
              </button>
            </div>
            <div className="group-data-[collapsible=icon]:block group-data-[collapsible=icon]:mx-auto hidden">
              <button onClick={handleCompanyClick} className="flex items-center justify-center">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-teal-100 text-teal-700 text-sm font-medium">
                    NL
                  </AvatarFallback>
                </Avatar>
              </button>
            </div>
          </div>
        </CompanyPopover>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
