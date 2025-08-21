import { 
  User, 
  Settings,
  Home,
  ChevronDown,
  ChevronRight,
  FileText,
  Building2,
  CreditCard,
  Banknote,
  TrendingUp,
  Users,
  Calendar,
  Building,
  Target,
  Megaphone,
  Landmark,
  Server,
  Shield,
  Cog,
  Plug
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarHeader,
  SidebarRail,
  SidebarFooter
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useNavigate, useLocation } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";

const adminMenuItems = [
  {
    title: "Página Inicial",
    url: "/admin",
    icon: Home,
  },
  {
    title: "Administrador",
    icon: User,
    subItems: [
      {
        title: "Solicitações de KYC",
        url: "/admin/kyc-requests",
        icon: FileText,
      },
      {
        title: "Todas as Empresas",
        url: "/admin/empresas",
        icon: Building2,
      },
      {
        title: "Todas as Transações",
        url: "/admin/transacoes",
        icon: CreditCard,
      },
      {
        title: "Todos os Saques",
        url: "/admin/saques",
        icon: Banknote,
      },
      {
        title: "Todas Antecipações",
        url: "/admin/antecipacoes",
        icon: TrendingUp,
      },
      {
        title: "Todos os usuários",
        url: "/admin/users",
        icon: Users,
      },
      {
        title: "Faturamento por Período",
        url: "/admin/faturamento-periodo",
        icon: Calendar,
      },
      {
        title: "Faturamento por Empresa",
        url: "/admin/faturamento-empresa",
        icon: Building,
      },
      {
        title: "Lucro por Empresa",
        url: "/admin/lucro-empresa",
        icon: Target,
      },
      {
        title: "Faturamento por Adquirente",
        url: "/admin/faturamento-adquirente",
        icon: CreditCard,
      },
      {
        title: "Anúncios",
        url: "/admin/anuncios",
        icon: Megaphone,
      },
    ]
  },
  {
    title: "Sistema",
    icon: Settings,
    subItems: [
      {
        title: "Adquirentes",
        url: "/admin/system/adquirentes",
        icon: Landmark,
      },
      {
        title: "Baas",
        url: "/admin/system/baas",
        icon: Server,
      },
      {
        title: "Caas",
        url: "/admin/system/caas",
        icon: Shield,
      },
      {
        title: "Configurações",
        url: "/admin/system/configuracoes",
        icon: Cog,
      },
      {
        title: "Integrações",
        url: "/admin/system/integracoes",
        icon: Plug,
      },
    ]
  },
];

export function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const isActiveRoute = (url: string) => {
    return location.pathname === url;
  };

  const isMenuExpanded = (title: string) => {
    return expandedMenus.includes(title);
  };

  const toggleMenu = (title: string) => {
    setExpandedMenus(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const hasActiveSubItem = (subItems: any[]) => {
    return subItems?.some(subItem => isActiveRoute(subItem.url));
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
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Administrador</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-2">
        <ScrollArea className="h-full pr-2">
          <div className="p-2">
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                  {adminMenuItems.map((item) => {
                    const isActive = item.url ? isActiveRoute(item.url) : false;
                    const hasSubItems = item.subItems && item.subItems.length > 0;
                    const isExpanded = isMenuExpanded(item.title);
                    const hasActiveSub = hasSubItems ? hasActiveSubItem(item.subItems) : false;
                    
                    return (
                      <SidebarMenuItem key={item.title}>
                        {hasSubItems ? (
                          <Collapsible 
                            open={isExpanded} 
                            onOpenChange={() => toggleMenu(item.title)}
                          >
                            <CollapsibleTrigger asChild>
                              <SidebarMenuButton
                                className={`flex items-center gap-3 px-3 py-4 rounded-xl transition-all duration-200 group w-full text-left border hover:shadow-sm active:scale-[0.99] ${
                                  hasActiveSub
                                    ? 'bg-white text-gray-900 border-gray-200 shadow-sm font-semibold' 
                                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50/80 border-transparent hover:border-gray-100'
                                }`}
                                tooltip={item.title}
                                size="lg"
                              >
                                <div className={`w-6 h-6 flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                                  hasActiveSub
                                    ? 'bg-teal-100 rounded-md' 
                                    : ''
                                }`}>
                                  <item.icon className={`w-4 h-4 transition-all duration-200 ${
                                    hasActiveSub
                                      ? 'text-teal-600' 
                                      : 'text-teal-600 group-hover:text-teal-700'
                                  }`} />
                                </div>
                                <span className="font-medium text-sm group-data-[collapsible=icon]:hidden whitespace-nowrap overflow-hidden text-ellipsis flex-1">
                                  {item.title}
                                </span>
                                <div className="group-data-[collapsible=icon]:hidden">
                                  {isExpanded ? (
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4 text-gray-400" />
                                  )}
                                </div>
                              </SidebarMenuButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <SidebarMenuSub className="ml-4 border-l border-gray-200/50 pl-2 mt-1">
                                {item.subItems.map((subItem) => {
                                  const isSubActive = isActiveRoute(subItem.url);
                                  return (
                                    <SidebarMenuSubItem key={subItem.title}>
                                      <SidebarMenuSubButton
                                        onClick={() => navigate(subItem.url)}
                                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group w-full text-left ${
                                          isSubActive 
                                            ? 'bg-teal-600 text-white shadow-sm font-medium' 
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50/80'
                                        }`}
                                      >
                                        <subItem.icon className={`w-4 h-4 transition-all duration-200 ${
                                          isSubActive 
                                            ? 'text-white' 
                                            : 'text-gray-400 group-hover:text-teal-600'
                                        }`} />
                                        <span className="text-sm">
                                          {subItem.title}
                                        </span>
                                      </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                  );
                                })}
                              </SidebarMenuSub>
                            </CollapsibleContent>
                          </Collapsible>
                        ) : (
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
                        )}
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
        <div className="group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50/50">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-teal-100 text-teal-700 text-sm font-medium">
                AD
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900 truncate">
                Administrador
              </p>
              <p className="text-xs text-gray-500 truncate">
                admin@orionbank.com
              </p>
            </div>
          </div>
        </div>
        <div className="group-data-[collapsible=icon]:block group-data-[collapsible=icon]:mx-auto hidden">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-teal-100 text-teal-700 text-sm font-medium">
              AD
            </AvatarFallback>
          </Avatar>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}