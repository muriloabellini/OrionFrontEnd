import { useState } from "react";
import { Filter, FileText, Search, Calendar, Settings, CreditCard, Shield, Ban, DollarSign, LogOut, FileCheck, EyeIcon, EyeOffIcon, Webhook, Plus, Edit, Power, PowerOff, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface Announcement {
  id: string;
  titulo: string;
  descricao: string;
  banner: string;
  expiracao: Date;
  ativo: boolean;
  dataCriacao: string;
}

const mockAnnouncements: Announcement[] = [
  {
    id: "1",
    titulo: "Receba saques em Cripto e via Pix!",
    descricao: "Contato Gerente de Contas: 49 9953-2829",
    banner: "/lovable-uploads/2388bf6a-88e9-4338-8e80-4ccb4a8f277c.png",
    expiracao: new Date("2025-06-13"),
    ativo: true,
    dataCriacao: "15/07/2025 às 21:00",
  },
  {
    id: "2",
    titulo: "Nova funcionalidade de transferências",
    descricao: "Agora você pode fazer transferências instantâneas 24h por dia",
    banner: "",
    expiracao: new Date("2025-08-15"),
    ativo: false,
    dataCriacao: "14/07/2025 às 18:30",
  },
];

function AnnouncementModal({ 
  announcement, 
  isOpen, 
  onClose, 
  onSave 
}: { 
  announcement?: Announcement | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Partial<Announcement>) => void;
}) {
  const [titulo, setTitulo] = useState(announcement?.titulo || "");
  const [descricao, setDescricao] = useState(announcement?.descricao || "");
  const [banner, setBanner] = useState(announcement?.banner || "");
  const [expiracao, setExpiracao] = useState<Date | undefined>(announcement?.expiracao);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    if (!titulo.trim()) {
      toast({
        title: "Erro",
        description: "O título é obrigatório",
        variant: "destructive",
      });
      return;
    }

    if (!descricao.trim()) {
      toast({
        title: "Erro", 
        description: "A descrição é obrigatória",
        variant: "destructive",
      });
      return;
    }

    if (!expiracao) {
      toast({
        title: "Erro",
        description: "A data de expiração é obrigatória", 
        variant: "destructive",
      });
      return;
    }

    onSave({
      titulo,
      descricao,
      banner,
      expiracao,
    });

    toast({
      title: "Sucesso",
      description: announcement ? "Anúncio atualizado com sucesso!" : "Anúncio criado com sucesso!",
    });

    onClose();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real application, you would upload the file to a server
      // For now, we'll just create a URL for preview
      const url = URL.createObjectURL(file);
      setBanner(url);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white border-gray-200">
        <DialogHeader className="space-y-3">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold text-gray-900">
              {announcement ? 'Editar Anúncio' : 'Criar Anúncio'}
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-900 mb-2 block">
              Título
            </label>
            <Input
              placeholder="Digite o título do anúncio"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="border-gray-200 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-900 mb-2 block">
              Descrição
            </label>
            <Textarea
              placeholder="Digite a descrição do anúncio"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              className="min-h-[60px] border-gray-200 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-900 mb-2 block">
              Banner
            </label>
            <div className="space-y-3">
              {banner && (
                <div className="relative">
                  <img 
                    src={banner} 
                    alt="Banner preview" 
                    className="w-full h-24 object-cover rounded-lg border border-gray-200"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setBanner("")}
                    className="absolute top-1 right-1 bg-black/50 hover:bg-black/70 text-white"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              )}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="banner-upload"
                />
                <label 
                  htmlFor="banner-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <Upload className="h-6 w-6 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    Clique para fazer upload
                  </span>
                  <span className="text-xs text-gray-400">
                    * arquivos aceitos: .jpg, .jpeg, .png | Proporção recomendada 16:1
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-900 mb-2 block">
              Expiração
            </label>
            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal bg-white border-gray-200 text-gray-900",
                    !expiracao && "text-muted-foreground"
                  )}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {expiracao ? (
                    format(expiracao, "dd/MM/yyyy", { locale: pt })
                  ) : (
                    <span>Selecionar data</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={expiracao}
                  onSelect={(date) => {
                    setExpiracao(date);
                    setIsCalendarOpen(false);
                  }}
                  disabled={(date) => date < new Date()}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          <Button 
            onClick={handleSave}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Confirmar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Announcements() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [announcements, setAnnouncements] = useState(mockAnnouncements);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const filteredData = announcements.filter((item) => {
    const matchesSearch = item.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.descricao.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "ativo" && item.ativo) ||
                         (statusFilter === "inativo" && !item.ativo);
    return matchesSearch && matchesStatus;
  });

  const handleCreateAnnouncement = () => {
    setSelectedAnnouncement(null);
    setIsModalOpen(true);
  };

  const handleEditAnnouncement = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement);
    setIsModalOpen(true);
  };

  const handleSaveAnnouncement = (data: Partial<Announcement>) => {
    if (selectedAnnouncement) {
      // Update existing announcement
      setAnnouncements(prev => prev.map(item => 
        item.id === selectedAnnouncement.id 
          ? { ...item, ...data }
          : item
      ));
    } else {
      // Create new announcement
      const newAnnouncement: Announcement = {
        id: Date.now().toString(),
        titulo: data.titulo || "",
        descricao: data.descricao || "",
        banner: data.banner || "",
        expiracao: data.expiracao || new Date(),
        ativo: true,
        dataCriacao: new Date().toLocaleString("pt-BR"),
      };
      setAnnouncements(prev => [newAnnouncement, ...prev]);
    }
  };

  const handleToggleStatus = (id: string) => {
    setAnnouncements(prev => prev.map(item =>
      item.id === id ? { ...item, ativo: !item.ativo } : item
    ));
    
    const announcement = announcements.find(item => item.id === id);
    toast({
      title: "Status atualizado",
      description: `Anúncio ${announcement?.ativo ? 'desativado' : 'ativado'} com sucesso!`,
    });
  };

  const getStatusBadge = (ativo: boolean) => {
    return ativo ? (
      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
        Ativo
      </Badge>
    ) : (
      <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
        Inativo
      </Badge>
    );
  };

  const isExpired = (expiracao: Date) => {
    return new Date() > expiracao;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Anúncios</h1>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-gray-600 font-medium">
              Gerencie os <span className="text-green-600 font-semibold">anúncios</span> exibidos para os usuários
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Button 
            onClick={handleCreateAnnouncement}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Criar Anúncio
          </Button>
        </div>
      </div>

      <Card className="bg-white border border-gray-200">
        <div className="p-6">
          {/* Search and Filters */}
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar por título ou descrição..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full bg-white border-gray-200 text-gray-900 h-10"
              />
            </div>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-600 font-medium">Filtros:</span>
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px] bg-white border-gray-200 text-gray-900">
                  <SelectValue>
                    {statusFilter === "all" ? "Status" : statusFilter === "ativo" ? "Ativo" : "Inativo"}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="ativo">Ativo</SelectItem>
                  <SelectItem value="inativo">Inativo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Table */}
          <div className="border border-gray-200 rounded-lg overflow-hidden mt-8">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="text-gray-700 font-semibold">Título</TableHead>
                  <TableHead className="text-gray-700 font-semibold">Descrição</TableHead>
                  <TableHead className="text-gray-700 font-semibold">Expiração</TableHead>
                  <TableHead className="text-gray-700 font-semibold">Status</TableHead>
                  <TableHead className="text-gray-700 font-semibold text-center">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium text-gray-900">
                      <div className="flex items-center gap-3">
                        {item.banner && (
                          <img 
                            src={item.banner} 
                            alt="Banner" 
                            className="w-12 h-8 object-cover rounded border border-gray-200"
                          />
                        )}
                        <span className="truncate max-w-xs">{item.titulo}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-700">
                      <span className="truncate max-w-xs block">{item.descricao}</span>
                    </TableCell>
                    <TableCell className="text-gray-700">
                      <div className="flex flex-col">
                        <span>{format(item.expiracao, "dd/MM/yyyy", { locale: pt })}</span>
                        {isExpired(item.expiracao) && (
                          <span className="text-red-600 text-xs">Expirado</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(item.ativo)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditAnnouncement(item)}
                          className="text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleStatus(item.id)}
                          className={cn(
                            "hover:bg-gray-100",
                            item.ativo 
                              ? "text-red-600 hover:text-red-700" 
                              : "text-green-600 hover:text-green-700"
                          )}
                        >
                          {item.ativo ? (
                            <PowerOff className="h-4 w-4" />
                          ) : (
                            <Power className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredData.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              Nenhum anúncio encontrado.
            </div>
          )}
        </div>
      </Card>

      {/* Announcement Modal */}
      <AnnouncementModal
        announcement={selectedAnnouncement}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveAnnouncement}
      />
    </div>
  );
}