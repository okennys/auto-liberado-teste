import { motion, useMotionValue, animate, useMotionValueEvent } from 'motion/react';
import { 
  ShieldCheck, 
  Users, 
  Search, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Zap, 
  BarChart3, 
  Globe, 
  Menu, 
  X,
  Building2,
  ShoppingBag,
  Database,
  Smartphone,
  AlertCircle,
  Linkedin,
  Instagram,
  Youtube,
  Car,
  LayoutDashboard,
  UserPlus,
  UserCheck,
  Settings,
  LogOut,
  HelpCircle,
  ChevronDown,
  Bell,
  Maximize,
  Check,
  AlertTriangle,
  User,
  CreditCard,
  Scale,
  Share2,
  Eye,
  MoreVertical,
  ChevronLeft,
  Plus
} from 'lucide-react';
import { useState, useEffect, MouseEvent, FormEvent } from 'react';

// --- Data ---

const researchSpheres = [
  {
    id: 'criminal',
    label: 'Criminal',
    icon: Scale,
    items: [
      { name: 'Antecedentes Criminais (PC)', desc: 'Consulta em bases estaduais para identificar registros criminais.' },
      { name: 'Antecedentes Criminais (PF)', desc: 'Verificação de crimes federais em todo o território nacional.' },
      { name: 'Mandados de Prisão', desc: 'Busca ativa por ordens de prisão em aberto no Banco Nacional.' },
      { name: 'Processos em TRFs', desc: 'Pesquisa em Tribunais Regionais Federais para processos em andamento.' }
    ]
  },
  {
    id: 'cadastral',
    label: 'Cadastral',
    icon: Database,
    items: [
      { name: 'E-mails relacionados', desc: 'Identificação de endereços eletrônicos vinculados ao CPF.' },
      { name: 'Telefones Relacionados', desc: 'Listagem de números de telefone fixos e móveis associados.' },
      { name: 'Endereços Relacionados', desc: 'Histórico de endereços residenciais e comerciais.' },
      { name: 'Veículos Relacionados', desc: 'Consulta de automóveis e outros veículos registrados.' },
      { name: 'Empresas Relacionadas', desc: 'Vínculos societários e participações em empresas (CNPJs).' },
      { name: 'Pessoas Relacionadas', desc: 'Vínculos familiares e contatos próximos identificados.' }
    ]
  },
  {
    id: 'judicial',
    label: 'Judicial',
    icon: FileText,
    items: [
      { name: 'Processos Criminais', desc: 'Detalhamento de ações penais em todas as instâncias.' },
      { name: 'Processos Cíveis', desc: 'Consulta de ações de natureza civil e indenizações.' },
      { name: 'Processos Administrativos', desc: 'Verificação de processos em órgãos públicos e conselhos.' }
    ]
  },
  {
    id: 'credito',
    label: 'Crédito',
    icon: CreditCard,
    items: [
      { name: 'Score de Crédito', desc: 'Pontuação que indica o perfil de pagador do consultado.' },
      { name: 'Risco de Inadimplência', desc: 'Análise estatística de risco de não pagamento.' },
      { name: 'Relação de Dívidas', desc: 'Detalhamento de débitos pendentes e valores em aberto.' },
      { name: 'Protestos Nacionais', desc: 'Busca por títulos protestados em cartórios de todo o país.' },
      { name: 'Dívidas Judiciais', desc: 'Identificação de valores devidos por decisões judiciais.' }
    ]
  },
  {
    id: 'social',
    label: 'Social',
    icon: Users,
    items: [
      { name: 'Situação do CPF', desc: 'Validação da regularidade junto à Receita Federal.' },
      { name: 'Benefícios Sociais', desc: 'Consulta de recebimento de auxílios governamentais.' },
      { name: 'Histórico Profissional', desc: 'Análise de vínculos empregatícios e renda estimada.' },
      { name: 'Índice de Turnover', desc: 'Frequência de troca de empregos nos últimos anos.' }
    ]
  },
  {
    id: 'regulatoria',
    label: 'Regulatória',
    icon: ShieldCheck,
    items: [
      { name: 'Compliance iGaming', desc: 'Aderência às normas do setor de apostas e jogos.' },
      { name: 'Pessoa Exposta (PEP)', desc: 'Identificação de cargos públicos ou vínculos políticos.' },
      { name: 'Sanções e Restrições', desc: 'Busca em listas restritivas nacionais e internacionais.' },
      { name: 'Pesquisa OFAC', desc: 'Consulta na lista de ativos estrangeiros dos EUA.' }
    ]
  },
  {
    id: 'identificacao',
    label: 'Identificação',
    icon: UserCheck,
    items: [
      { name: 'IA & OCR de Documentos', desc: 'Extração e validação automática de dados de RG/CNH.' },
      { name: 'Anti-Fraude Documental', desc: 'Análise de integridade e autenticidade do documento.' },
      { name: 'Prova de Vida', desc: 'Tecnologia para garantir que o usuário é uma pessoa real.' },
      { name: 'Facematch Biométrico', desc: 'Comparação entre a foto do documento e a selfie.' },
      { name: 'Self Onboarding', desc: 'Processo de cadastro autônomo via link criptografado.' }
    ]
  }
];

// --- Components ---

const Counter = ({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) => {
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const controls = animate(count, value, { 
      duration: 2,
      ease: "easeOut"
    });
    return controls.stop;
  }, [value, count]);

  useMotionValueEvent(count, "change", (latest) => {
    setDisplayValue(latest.toFixed(decimals));
  });

  return <span>{displayValue}{suffix}</span>;
};

const WHATSAPP_LINK = "https://wa.me/5511961759438";
const API_DOCS_LINK = "https://api.liberadoapp.com/docs";

const handleRDTrigger = (e?: MouseEvent | FormEvent) => {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  
  // Seletores para o botão do RD Station
  const rdButton = document.querySelector('.rdstation-popup-js-floating-button, .bricks--floating--button, [id^="rd-button-"], .rd-popup-button') as HTMLElement;
  
  if (rdButton) {
    rdButton.click();
  } else {
    window.open(WHATSAPP_LINK, '_blank');
  }
};

const Navbar = ({ onNavigate, currentPage }: { onNavigate: (p: 'home' | 'about') => void, currentPage: 'home' | 'about' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Riscos', href: '#riscos', type: 'anchor' },
    { name: 'Consultas', href: '#consultas', type: 'anchor' },
    { name: 'Planos', href: '#planos', type: 'anchor' },
    { name: 'Quem Somos', href: 'about', type: 'page' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <nav className={`transition-all duration-300 ${isScrolled || currentPage !== 'home' ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div onClick={() => onNavigate('home')} className="cursor-pointer">
            <Logo />
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.type === 'anchor' ? (currentPage === 'home' ? link.href : `/#${link.href.replace('#', '')}`) : '#'}
                onClick={(e) => {
                  if (link.type === 'page') {
                    e.preventDefault();
                    onNavigate('about');
                  } else if (currentPage !== 'home') {
                    onNavigate('home');
                  }
                }}
                className={`text-sm font-bold transition-colors ${
                  link.type === 'page' && currentPage === 'about' 
                    ? 'text-brand-electric' 
                    : 'text-brand-deep/70 hover:text-brand-electric'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="#"
              onClick={handleRDTrigger}
              className="hidden sm:block bg-brand-cta text-brand-deep px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-cta-hover transition-all shadow-lg shadow-brand-cta/10"
            >
              Falar no WhatsApp
            </a>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-brand-deep"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 p-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.type === 'anchor' ? (currentPage === 'home' ? link.href : `/#${link.href.replace('#', '')}`) : '#'}
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    if (link.type === 'page') {
                      e.preventDefault();
                      onNavigate('about');
                    } else if (currentPage !== 'home') {
                      onNavigate('home');
                    }
                  }}
                  className={`text-lg font-bold transition-colors ${
                    link.type === 'page' && currentPage === 'about' 
                      ? 'text-brand-electric' 
                      : 'text-brand-deep hover:text-brand-electric'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#"
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  handleRDTrigger(e);
                }}
                className="bg-brand-cta text-brand-deep w-full py-4 rounded-xl font-bold text-center mt-2"
              >
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </nav>
    </div>
  );
};

const ResearchSpheres = () => {
  const [activeTab, setActiveTab] = useState(researchSpheres[0].id);
  const activeSphere = researchSpheres.find(s => s.id === activeTab) || researchSpheres[0];

  return (
    <div className="w-full max-w-6xl mx-auto bg-white rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[500px]">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-72 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-100 flex flex-row md:flex-col overflow-x-auto md:overflow-y-auto custom-scrollbar shrink-0">
        <div className="p-6 hidden md:block border-b border-slate-100 bg-white/50">
          <h4 className="text-xs font-black text-brand-deep uppercase tracking-[0.2em]">Esferas de Pesquisa</h4>
        </div>
        <div className="flex flex-row md:flex-col p-2 md:p-4 gap-1 min-w-max md:min-w-0">
          {researchSpheres.map((sphere) => (
            <button
              key={sphere.id}
              onClick={() => setActiveTab(sphere.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left whitespace-nowrap md:whitespace-normal ${
                activeTab === sphere.id 
                  ? 'bg-brand-electric text-white shadow-lg shadow-brand-electric/20' 
                  : 'text-slate-500 hover:bg-slate-200/50 hover:text-brand-deep'
              }`}
            >
              <sphere.icon size={16} className={activeTab === sphere.id ? 'text-white' : 'text-slate-400'} />
              <span>{sphere.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 md:p-10 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-electric/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 h-full flex flex-col"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-brand-electric/10 text-brand-electric rounded-2xl flex items-center justify-center shrink-0">
              <activeSphere.icon size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-brand-deep leading-tight">Esfera {activeSphere.label}</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Consultas em tempo real</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {activeSphere.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-brand-electric/20 hover:bg-white hover:shadow-md transition-all group"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 bg-white text-brand-electric rounded-lg flex items-center justify-center shadow-sm group-hover:bg-brand-electric group-hover:text-white transition-colors shrink-0">
                    <Check size={12} />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 mb-1 leading-tight">{item.name}</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-deep text-white rounded-lg flex items-center justify-center">
                <ShieldCheck size={16} />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Dados com Validade Jurídica</span>
            </div>
            <button className="text-brand-electric text-[10px] font-bold uppercase tracking-widest hover:underline">Ver exemplo de dossiê</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const PlatformPreview = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto mt-8 md:mt-16 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-[#F8F9FA] flex flex-col md:flex-row h-[600px] md:h-[800px]">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-[#0A1629] text-white flex flex-col shrink-0 md:overflow-y-auto custom-scrollbar">
        {/* User Profile Sidebar - Hidden on mobile */}
        <div className="p-6 hidden md:flex flex-col items-center text-center border-b border-white/5">
          <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-brand-electric/30">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
              alt="Usuário Liberado" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <h4 className="font-bold text-sm">João Silva</h4>
          <p className="text-[10px] text-slate-400">joao.silva@exemplo.com.br</p>
        </div>

        {/* Account Selector - Hidden on mobile */}
        <div className="px-4 py-4 hidden md:block">
          <div className="bg-brand-electric/20 border border-brand-electric/30 rounded-lg p-3 flex items-center justify-between cursor-pointer">
            <span className="text-xs font-bold text-brand-electric">Liberado Comercial</span>
            <ChevronDown size={14} className="text-brand-electric" />
          </div>
        </div>

        {/* Menu Items - Horizontal scroll on mobile */}
        <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-hidden p-2 md:p-2 space-x-1 md:space-x-0 md:space-y-1 custom-scrollbar shrink-0">
          {[
            { icon: LayoutDashboard, label: 'Resumo', active: true },
            { icon: Globe, label: 'Monitoramento', hasSub: true },
            { icon: Users, label: 'Pessoas' },
            { icon: Building2, label: 'Empresas' },
            { icon: Car, label: 'Veículos' },
            { icon: UserPlus, label: 'Convites' },
            { icon: UserCheck, label: 'Operadores' },
            { icon: FileText, label: 'Faturas' },
            { icon: Settings, label: 'Configurações', hasSub: true },
            { icon: LogOut, label: 'Sair' },
          ].map((item, i) => (
            <div 
              key={i} 
              className={`flex items-center justify-between px-4 py-2 md:py-3 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${item.active ? 'bg-brand-electric/20 text-brand-electric' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={16} md:size={18} />
                <span className="text-[10px] md:text-xs font-medium">{item.label}</span>
              </div>
              {item.hasSub && <ChevronDown size={12} className="opacity-50 hidden md:block" />}
            </div>
          ))}
        </div>

        {/* Support - Hidden on mobile */}
        <div className="p-6 mt-auto border-t border-white/5 hidden md:block">
          <div className="flex items-center gap-3 text-slate-400 hover:text-white cursor-pointer transition-colors">
            <HelpCircle size={18} />
            <span className="text-xs font-medium uppercase tracking-wider">Suporte</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white">
        {/* Top Header */}
        <div className="h-14 md:h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 shrink-0">
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-1.5 md:p-2 hover:bg-slate-100 rounded-full transition-colors">
              <ChevronLeft size={18} md:size={20} className="text-slate-600" />
            </button>
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80" 
                  alt="Candidato em Análise" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-bold text-[10px] md:text-sm text-slate-800 uppercase tracking-tight truncate max-w-[120px] md:max-w-none">Carlos Eduardo Oliveira</h3>
            </div>
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            <div className="flex items-center bg-red-500 text-white px-1.5 md:px-2 py-0.5 md:py-1 rounded-lg gap-1 cursor-pointer">
              <AlertCircle size={12} md:size={14} />
              <span className="text-[8px] md:text-[10px] font-bold">99</span>
            </div>
            {[UserPlus, Building2, Car, Maximize].map((Icon, i) => (
              <button key={i} className={`p-1.5 md:p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors ${i > 0 ? 'hidden sm:block' : ''}`}>
                <Icon size={16} md:size={18} />
              </button>
            ))}
          </div>
        </div>

        {/* Sub Navigation */}
        <div className="bg-white border-b border-slate-200 px-6 overflow-x-auto shrink-0">
          <div className="flex items-center gap-8 min-w-max">
            {[
              'Resumo', 'Identidade verificada', 'Perfil cadastral', 'Antecedentes criminais', 
              'Judicial', 'Crédito', 'Social', 'Compliance', 'Relatórios'
            ].map((item, i) => (
              <div 
                key={i} 
                className={`py-4 text-[11px] font-bold uppercase tracking-wider cursor-pointer border-b-2 transition-colors ${i === 0 ? 'border-brand-electric text-brand-electric' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto bg-[#F8F9FA] custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
            
            {/* Left Column: Verificações */}
            <div className="lg:col-span-3 space-y-4 md:y-6">
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-4 md:mb-6 flex items-center gap-2">
                  Verificações
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-1 gap-3 md:gap-4">
                  {[
                    { icon: User, label: 'Facematch', color: 'text-green-500' },
                    { icon: FileText, label: 'Documentos', color: 'text-green-500' },
                    { icon: ShieldCheck, label: 'Identidade verificada', color: 'text-green-500' },
                    { icon: Smartphone, label: 'Telefone celular', color: 'text-slate-400' },
                    { icon: FileText, label: 'Termos de uso', color: 'text-slate-400' },
                    { icon: User, label: 'Perfil cadastral', color: 'text-slate-400' },
                    { icon: Scale, label: 'Antecedentes criminais', color: 'text-red-500' },
                    { icon: Scale, label: 'Judicial', color: 'text-yellow-500' },
                    { icon: CreditCard, label: 'Crédito', color: 'text-red-500' },
                    { icon: Share2, label: 'Social', color: 'text-green-500' },
                    { icon: ShieldCheck, label: 'Compliance', color: 'text-green-500' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 md:gap-3 group cursor-pointer">
                      <div className={`${item.color} transition-transform group-hover:scale-110`}>
                        <item.icon size={14} md:size={16} />
                      </div>
                      <span className="text-[10px] md:text-[11px] font-medium text-slate-600">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <h4 className="font-bold text-slate-800">Dados pessoais</h4>
                  <Settings size={14} className="text-slate-400" />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <div>
                    <p className="text-[8px] md:text-[9px] font-bold text-slate-400 uppercase">CPF</p>
                    <p className="text-[11px] md:text-xs font-bold text-slate-700">123.456.789-00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Center & Right Column */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 content-start">
              
              {/* Facematch Card */}
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-4 text-xs md:text-sm">Facematch</h4>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <div className="aspect-square rounded-xl overflow-hidden border border-slate-100 mb-2">
                      <img 
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80" 
                        alt="Selfie" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-[10px] text-center font-medium text-slate-500">Selfie</p>
                  </div>
                  <X size={16} className="text-slate-300 shrink-0" />
                  <div className="flex-1">
                    <div className="aspect-square rounded-xl overflow-hidden border border-slate-100 mb-2 grayscale-[0.3] brightness-90">
                      <img 
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80" 
                        alt="Documento" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-[10px] text-center font-medium text-slate-500">Documento</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-bold text-green-500">Muito provável</span>
                    <span className="text-[10px] font-bold text-slate-700">93%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-deep w-[93%]" />
                  </div>
                </div>
              </div>

              {/* Resultado da IA */}
              <div className="bg-[#0A2E52] rounded-2xl p-4 md:p-6 shadow-xl text-white">
                <div className="flex items-center justify-between mb-6 md:mb-8">
                  <div className="flex items-center gap-2">
                    <Zap size={16} md:size={18} className="text-brand-electric" />
                    <h4 className="font-bold text-xs md:text-sm">Resultado da IA</h4>
                    <span className="bg-white/20 text-[7px] md:text-[8px] font-bold px-1 md:px-1.5 py-0.5 rounded uppercase">Beta</span>
                  </div>
                </div>
                
                <div className="mb-6 md:mb-8">
                  <div className="flex items-center gap-2 mb-2 md:mb-3">
                    <BarChart3 size={12} md:size={14} className="text-brand-electric" />
                    <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-wider">Análise de Risco</span>
                  </div>
                  <div className="relative h-2 md:h-2.5 w-full bg-gradient-to-r from-red-500 via-orange-500 via-yellow-500 to-green-500 rounded-full">
                    <motion.div 
                      animate={{ left: ['5%', '10%', '5%'] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 bg-white border-2 border-red-500 rounded-full shadow-lg cursor-pointer" 
                    />
                  </div>
                </div>

                <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-colors shadow-lg shadow-red-900/20">
                  Alto Risco
                </button>
              </div>

              {/* Identidade Verificada */}
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <h4 className="font-bold text-slate-800">Identidade verificada</h4>
                  <span className="bg-green-100 text-green-700 text-[8px] md:text-[9px] font-bold px-1.5 md:px-2 py-0.5 rounded uppercase">Conforme</span>
                </div>
                <div className="grid grid-cols-2 gap-x-3 md:gap-x-4 gap-y-2 md:gap-y-3">
                  {[
                    { label: 'Nome', ok: true },
                    { label: 'Biometria', ok: true },
                    { label: 'Data de nascimento', ok: true },
                    { label: 'RG', ok: true },
                    { label: 'CNH', alert: true },
                    { label: 'Nome da mãe', ok: true },
                    { label: 'Nome do pai', ok: true },
                    { label: 'CPF', ok: true },
                    { label: 'Situação cadastral (CPF)', ok: true },
                    { label: 'Possui impedimento (CNH)', ok: true },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 md:gap-2">
                      {item.ok ? (
                        <Check size={12} md:size={14} className="text-green-500 shrink-0" />
                      ) : item.alert ? (
                        <AlertTriangle size={12} md:size={14} className="text-slate-400 shrink-0" />
                      ) : (
                        <X size={12} md:size={14} className="text-red-500 shrink-0" />
                      )}
                      <span className="text-[9px] md:text-[10px] font-medium text-slate-600 truncate">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Perfil Cadastral */}
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <h4 className="font-bold text-slate-800">Perfil cadastral</h4>
                  <span className="bg-slate-100 text-slate-500 text-[8px] md:text-[9px] font-bold px-1.5 md:px-2 py-0.5 rounded uppercase">Não Verificado</span>
                </div>
                <div className="grid grid-cols-2 gap-x-3 md:gap-x-4 gap-y-2 md:gap-y-3">
                  {[
                    'E-mails', 'Telefones', 'Endereços', 'Veículos', 
                    'Relacionamentos com Empresas', 'Relacionamentos com Pessoas'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 md:gap-2 opacity-50">
                      <X size={12} md:size={14} className="text-slate-400 shrink-0" />
                      <span className="text-[9px] md:text-[10px] font-medium text-slate-600 truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Antecedentes Criminais */}
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <h4 className="font-bold text-slate-800">Antecedentes criminais</h4>
                  <span className="bg-red-100 text-red-700 text-[8px] md:text-[9px] font-bold px-1.5 md:px-2 py-0.5 rounded uppercase">Não Conforme</span>
                </div>
                <div className="grid grid-cols-2 gap-x-3 md:gap-x-4 gap-y-2 md:gap-y-3">
                  {[
                    { label: 'Pol. Federal', ok: true },
                    { label: 'Pol. Civil', ok: true },
                    { label: 'Mandados de Prisão', ok: true },
                    { label: 'Justiça TRF-1', ok: true },
                    { label: 'Justiça TRF-2', ok: true },
                    { label: 'Justiça TRF-3', ok: true },
                    { label: 'Justiça TRF-4', ok: true },
                    { label: 'Justiça TRF-5', ok: true },
                    { label: 'Justiça TRF-6', ok: true },
                    { label: 'BPO - Criminal', ok: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 md:gap-2">
                      {item.ok ? (
                        <Check size={12} md:size={14} className="text-green-500 shrink-0" />
                      ) : (
                        <X size={12} md:size={14} className="text-red-500 shrink-0" />
                      )}
                      <span className="text-[9px] md:text-[10px] font-medium text-slate-600 truncate">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center ${className}`}>
    <img 
      src="/LOGO-LIBERADO-AZUL.png" 
      alt="Liberado Logo" 
      className="h-8 w-auto" 
      referrerPolicy="no-referrer"
    />
  </div>
);

const AboutPage = () => {
  const team = [
    {
      name: "Daniel Dalcanale",
      role: "Founder",
      bio: "Especialista em Tecnologia da Informação, Desenvolvimento de Software e automação de processos de negócio. Daniel fundou o Liberado com a visão de simplificar e tornar acessível a verificação de segurança para empresas de todos os portes.",
      img: "https://media.licdn.com/dms/image/v2/D4D03AQGs6Zz-FpM3hQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1715873977344?e=1750118400&v=beta&t=k1YfN7X-wZ-wZ-wZ-wZ-wZ-wZ-wZ-wZ-wZ-wZ-wZ-w", // Placeholder if not found, but I'll use a generic safe one if needed
      linkedin: "https://www.linkedin.com/in/daniel-dalcanale/"
    },
    {
      name: "Milton Epelboin",
      role: "CEO & Co-founder",
      bio: "Executivo com vasta experiência em liderança e gestão de empresas de tecnologia. Como CEO do Liberado, Milton lidera a expansão estratégica e a consolidação da plataforma como referência em Security e Background Check no mercado corporativo.",
      img: "https://media.licdn.com/dms/image/v2/C4D03AQE2Xf-FpM3hQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1653424164134?e=1750118400&v=beta&t=k1YfN7X-wZ-wZ-wZ-wZ-wZ-wZ-wZ-wZ-wZ-wZ-wZ-w", // Placeholder
      linkedin: "https://www.linkedin.com/in/milton-epelboin-865164/"
    }
  ];

  return (
    <div className="pt-32 pb-20">
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-brand-deep mb-8">Quem somos?</h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Somos focados em soluções corporativas que envolvem tecnologias para oferecer soluções adequadas à necessidade do cliente. Com as melhores tecnologias de mercado e com altíssima segurança, desenvolvemos soluções baseadas em Inteligência Artificial, Big Data, Automação com robôs (RPAs) e Desenvolvimento Web/Mobile.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <p className="text-4xl font-bold text-brand-electric mb-2">+25</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-tight">Anos de<br/>Experiência</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-brand-electric mb-2">+400</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-tight">Clientes<br/>Atendidos</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-brand-electric mb-2">+5M</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-tight">Verificações<br/>Realizadas</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-brand-electric mb-2">100%</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-tight">Foco em<br/>Seguranca</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl text-brand-deep mb-6">Nosso Time</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Conheça as mentes por trás da plataforma que está transformando a segurança corporativa no Brasil.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {team.map((member, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                <div className="flex flex-col items-center text-center">
                  <div className="w-32 h-32 rounded-3xl bg-slate-100 mb-6 overflow-hidden border-4 border-white shadow-lg">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=0066FF&color=fff&size=256`} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-deep mb-1">{member.name}</h3>
                  <p className="text-brand-electric font-bold text-sm uppercase tracking-widest mb-6">{member.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-1">{member.bio}</p>
                  <a 
                    href={member.linkedin} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-2 text-brand-deep hover:text-brand-electric font-bold transition-colors"
                  >
                    <Linkedin size={20} />
                    <span>Conectar no LinkedIn</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 text-center">
        <div className="max-w-3xl mx-auto bg-brand-deep rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-electric/20 rounded-full -mr-16 -mt-16" />
          <h2 className="text-3xl font-bold mb-6 relative z-10">Quer saber mais como podemos ajudar sua empresa?</h2>
          <a 
            href="#"
            onClick={handleRDTrigger}
            className="bg-brand-cta text-brand-deep px-10 py-4 rounded-full font-bold hover:bg-brand-cta-hover transition-all shadow-xl relative z-10 inline-block"
          >
            Falar com um especialista
          </a>
        </div>
      </section>
    </div>
  );
};

export default function App() {
  const [page, setPage] = useState<'home' | 'about'>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="min-h-screen selection:bg-brand-electric selection:text-white">
      <Navbar 
        onNavigate={(p) => setPage(p)}
        currentPage={page}
      />

      {page === 'home' ? (
        <>
          {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 hero-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-electric/10 text-brand-electric px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} />
              <span>PESQUISE ANTECEDENTES EM TEMPO REAL</span>
            </div>
            <h1 className="text-[34px] leading-[34px] md:text-[48px] md:leading-[48px] text-brand-deep mb-6">
              Proteja a sua loja contra <span className="text-brand-electric">fraudes e estelionato</span>, consulte antecedentes em segundos.
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Evite golpes, fraudes e prejuízos antes de aprovar qualquer venda ou financiamento. Proteja seu estoque e seu caixa com o Liberado.
            </p>
            <ul className="space-y-3 mb-10 text-slate-600 font-medium text-sm">
              <li className="flex items-center gap-2"><CheckCircle2 className="text-brand-electric" size={18} /> Clientes com histórico de fraude</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="text-brand-electric" size={18} /> Documentos falsos ou manipulados</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="text-brand-electric" size={18} /> Risco de inadimplência oculto</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="text-brand-electric" size={18} /> Pessoas usando identidade de terceiros</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="text-brand-electric" size={18} /> Prevenção à Lavagem de Dinheiro (PLD)</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#"
                onClick={handleRDTrigger}
                className="bg-brand-cta text-brand-deep px-10 py-4 rounded-full font-bold hover:bg-brand-cta-hover transition-all shadow-xl shadow-brand-cta/20 flex items-center justify-center gap-2 group"
              >
                Falar com especialista no WhatsApp
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=1200" 
                alt="Loja de Carros" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Baixo Risco</p>
                  <p className="text-[10px] text-slate-400">Análise finalizada em 38,9s</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-brand-deep">
                +<Counter value={400} />
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Clientes<br/>Atendidos</span>
            </div>
            <div className="w-px h-12 bg-slate-200 hidden lg:block"></div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-brand-deep">
                +<Counter value={5} /> Milhões
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Consultas<br/>Realizadas</span>
            </div>
            <div className="w-px h-12 bg-slate-200 hidden lg:block"></div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-brand-deep">
                <Counter value={100} suffix="%" />
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Segurança no seu processo<br/>de decisão</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="riscos" className="py-24 px-6 bg-slate-50 scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl text-brand-deep mb-6">A verdade que ninguém te conta sobre vender sem verificar o cliente</h2>
            <p className="text-slate-600 text-lg">
              Vender veículos sem conhecer o histórico real do comprador pode causar chargeback, inadimplência e novos golpes. Muitos lojistas perdem carros e dinheiro por confiar apenas em aparência.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: AlertCircle, title: 'Identidade Falsa', desc: 'Golpes articulados com documentos manipulados que passam em verificações simples.' },
              { icon: ShieldCheck, title: 'Uso de Laranjas', desc: 'Identifique se o comprador real é quem diz ser ou se está usando terceiros para fraude.' },
              { icon: FileText, title: 'Histórico de Estelionato', desc: 'Descubra se o cliente já possui passagens ou processos por fraudes financeiras.' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
              >
                <div className="w-14 h-14 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-6">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-brand-deep mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-brand-deep rounded-[3rem] p-8 md:p-16 border border-slate-800 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-electric/10 rounded-full -mr-32 -mt-32" />
            <div className="relative z-10 text-white">
              <h3 className="text-2xl md:text-4xl font-bold mb-10 text-center">Um único erro pode custar um carro inteiro.</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { label: 'Financiamentos Fraudulentos', val: '42%', sub: 'das fraudes automotivas' },
                  { label: 'Prejuízo Médio', val: 'R$ 75k', sub: 'por veículo perdido' },
                  { label: 'Inadimplência Oculta', val: '28%', sub: 'em clientes com bom score' },
                  { label: 'Recuperação de Ativos', val: '< 15%', sub: 'taxa média de sucesso' }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-4xl font-bold text-brand-electric mb-2">{stat.val}</p>
                    <p className="text-sm font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                    <p className="text-xs text-slate-400">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 text-center text-brand-deep font-bold italic text-xl">
            "É como ter um analista antifraude dentro da sua loja, 24h por dia."
          </div>
        </div>
      </section>

      {/* Pricing Section - Moved below second fold */}
      <section id="planos" className="py-24 px-6 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-electric font-bold text-xs uppercase tracking-widest mb-2">Escolha seu plano</p>
            <h2 className="text-3xl md:text-5xl text-brand-deep">Qual o melhor <span className="text-brand-electric">plano</span> para você?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                name: 'Start',
                price: 'R$397,00',
                features: ['Acesso na plataforma', 'Consulta básica online'],
                not: ['Sem consulta via API', 'Não possui relatório', 'Usuários limitados']
              },
              {
                name: 'Basic',
                price: 'R$797,00',
                recommended: true,
                features: ['Acesso na plataforma', 'Consulta básica online', 'Consulta avançada', 'Relatório Dossiê'],
                not: ['Sem consulta via API']
              },
              {
                name: 'Standard',
                price: 'R$1.797,00',
                features: ['Acesso na plataforma', 'Consulta básica online', 'Consulta avançada', 'Integração via API', 'Relatório Dossiê']
              },
              {
                name: 'Enterprise',
                price: 'Consulte-nos',
                features: ['Acesso na plataforma', 'Consulta básica online', 'Consulta avançada', 'Integração via API', 'Relatório Dossiê', 'Suporte dedicado']
              }
            ].map((plan, i) => (
              <div key={i} className={`relative p-8 rounded-3xl border ${plan.recommended ? 'border-brand-electric shadow-xl ring-1 ring-brand-electric' : 'border-slate-100 shadow-sm'} flex flex-col group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-white`}>
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ffe200] text-brand-deep px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    Recomendamos!
                  </div>
                )}
                <h3 className="text-xl font-bold text-brand-deep mb-2">{plan.name}</h3>
                <div className="mb-8">
                  <span className="text-3xl font-bold text-brand-deep">{plan.price}</span>
                  {plan.price !== 'Consulte-nos' && <span className="text-slate-400 text-sm">/mês</span>}
                </div>
                
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs font-medium text-slate-600">
                      <CheckCircle2 className="text-brand-electric shrink-0" size={14} />
                      <span>{f}</span>
                    </li>
                  ))}
                  {plan.not?.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs font-medium text-slate-400">
                      <X className="text-red-400 shrink-0" size={14} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href="#"
                  onClick={handleRDTrigger}
                  className={`w-full py-4 rounded-full font-bold text-sm text-center transition-all ${plan.recommended ? 'bg-[#ffe200] text-brand-deep shadow-lg shadow-[#ffe200]/20' : 'border border-brand-electric text-brand-electric hover:bg-brand-electric/5'}`}
                >
                  Falar com especialista no WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="consultas" className="py-24 px-6 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-5xl text-brand-deep mb-8">
              Liberado: A blindagem que o seu caixa merece
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Utilizamos dados oficiais e inteligência artificial para realizar uma análise completa de risco do cliente antes de qualquer venda ou financiamento.
            </p>
          </div>
          
          <div className="w-full mb-24">
            <ResearchSpheres />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full mb-24">
            {[
              { title: 'Validação de Identidade', icon: ShieldCheck },
              { title: 'Antecedentes Criminais', icon: Scale },
              { title: 'Score de Risco', icon: BarChart3 },
              { title: 'Histórico Financeiro', icon: CreditCard },
              { title: 'Compliance e PLD', icon: ShieldCheck },
              { title: 'Análise de Documentos', icon: FileText },
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col items-center gap-4 text-center">
                <div className="text-brand-electric"><item.icon size={24} /></div>
                <span className="text-xs font-bold text-brand-deep leading-tight">{item.title}</span>
              </div>
            ))}
          </div>
          <div className="relative w-full max-w-4xl">
            <img 
              src="/KYC.jpeg" 
              alt="KYE" 
              className="rounded-3xl shadow-2xl object-cover w-full aspect-[21/9]"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-brand-deep text-white p-8 rounded-3xl shadow-2xl w-64 text-left"
            >
              <p className="text-4xl font-bold mb-2">
                <Counter value={99.9} decimals={1} suffix="%" />
              </p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Precisão nos dados</p>
              <div className="h-1.5 w-full bg-white/10 mt-4 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "99.9%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="h-full bg-brand-electric"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Usage Scenarios Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-electric font-bold text-xs uppercase tracking-widest mb-2">Nossa Plataforma</p>
            <h2 className="text-3xl md:text-5xl text-brand-deep">Como você pode usar?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
            {[
              { id: '01', title: 'Consultas unitárias', desc: 'Utilize nossa interface WEB intuitiva para realizar o cadastro e pesquisas sempre que necessário.' },
              { id: '02', title: 'Consultas em massa', desc: 'Faça consultas em massa através de upload de arquivos (CSV ou JSON).' },
              { id: '03', title: 'Análise de Documentos', desc: 'Nossa IA identifica RG/CNH, extrai dados via OCR e valida biometria facial.' },
              { id: '04', title: 'Convites externos', desc: 'Envie convites seguros para permitir que as pessoas façam seu auto-cadastro (SMS ou e-mail)' },
              { id: '05', title: 'Dossiê Comprobatório', desc: 'Exporte relatórios em PDF consolidando dados e atestados de todos os sistemas consultados, garantindo compliance e suporte à PLD.' },
              { id: '06', title: 'API REST / CRM', desc: 'Integre seus atuais sistemas de gestão e CRM com o Liberado através de API REST.' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-5xl font-display font-bold text-brand-electric mb-6">{item.id}</span>
                <h3 className="text-xl font-bold text-brand-deep mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <p className="text-slate-500 text-sm mb-8 italic">O Liberado App emite certidões oficiais e dossiês completos em segundos.</p>
            <a 
              href="#"
              onClick={handleRDTrigger}
              className="inline-flex items-center gap-2 bg-brand-electric text-white px-10 py-4 rounded-full font-bold hover:bg-brand-deep transition-all shadow-lg"
            >
              Falar com especialista no WhatsApp <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Segments Section */}
      <section id="segmentos" className="py-24 px-6 bg-slate-50 scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-electric font-bold text-xs uppercase tracking-widest mb-2">Para quem é</p>
            <h2 className="text-3xl md:text-5xl text-brand-deep">Feito para quem não pode <span className="text-brand-electric">errar na venda</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Lojas Multimarcas', desc: 'Proteja seu estoque multimarcas contra compradores com histórico de fraude.', icon: <Car size={20}/> },
              { title: 'Concessionárias', desc: 'Agilidade e segurança no onboarding de clientes para vendas de veículos novos e seminovos.', icon: <Zap size={20}/> },
              { title: 'Financeiras Automotivas', desc: 'Análise profunda de risco antes de aprovar qualquer linha de crédito ou financiamento.', icon: <CreditCard size={20}/> },
              { title: 'Financiamento Próprio', desc: 'Para lojas que operam com risco próprio e precisam de blindagem total contra inadimplência.', icon: <ShieldCheck size={20}/> },
              { title: 'Operações de Alto Volume', desc: 'Automação para lojas com grande fluxo de clientes e necessidade de resposta em segundos.', icon: <Users size={20}/> },
              { title: 'Repasses e Frotistas', desc: 'Verificações rápidas para transações entre lojistas e operações de frotas.', icon: <Smartphone size={20}/> }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:border-brand-electric/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-brand-electric/10 flex items-center justify-center text-brand-electric shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-brand-deep text-sm mb-1">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section (Moved to after Risks) */}

      {/* Differentials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl text-brand-deep mb-6">Venda com segurança total</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Reduza Inadimplência', desc: 'Filtre clientes de alto risco antes de assinar o contrato.' },
              { title: 'Evite Golpes', desc: 'Detecte fraudes de identidade antes mesmo que elas aconteçam.' },
              { title: 'Mais Aprovação', desc: 'Aumente a taxa de aprovação com dados reais que trazem confiança.' },
              { title: 'Proteja seu Estoque', desc: 'Não entregue a chave do seu veículo para falsos compradores.' },
              { title: 'Compliance & PLD', desc: 'Esteja em conformidade com as normas de Prevenção à Lavagem de Dinheiro.' },
              { title: 'Decisões em Dados', desc: 'Abandone o "achismo" e tome decisões baseadas em informações oficiais.' }
            ].map((card, i) => (
              <div key={i} className="p-8 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-brand-deep mb-4">{card.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a 
              href="#"
              onClick={handleRDTrigger}
              className="inline-block bg-brand-deep text-white px-10 py-4 rounded-full font-bold hover:bg-brand-electric transition-all shadow-xl shadow-brand-deep/20"
            >
              Falar com especialista agora
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-brand-deep text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-4xl mb-6">O que dizem os lojistas</h2>
              <p className="text-slate-400">Donos de lojas e gerentes que já blindaram seu estoque com o Liberado.</p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { name: 'Ricardo Silva', role: 'Dono de Multimarcas', text: 'Evitamos a entrega de dois carros para estelionatários no primeiro mês de uso. O investimento se pagou em segundos.' },
                { name: 'Marcos Oliveira', role: 'Gerente Comercial', text: 'A análise de risco do Liberado é muito superior às consultas tradicionais. Agora vendemos com a certeza de que vamos receber.' }
              ].map((t, i) => (
                <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10">
                  <p className="text-lg italic mb-6 text-slate-300">"{t.text}"</p>
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-xs text-brand-electric font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security & LGPD */}
      <section id="seguranca" className="py-24 px-6 bg-slate-50 scroll-mt-28">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-20 h-20 bg-brand-electric/10 text-brand-electric rounded-3xl flex items-center justify-center shrink-0">
            <Lock size={40} />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl text-brand-deep mb-4">Segurança de dados e Compliance LGPD</h2>
            <p className="text-slate-600 leading-relaxed">
              Tratamos a segurança como prioridade máxima. Toda a nossa infraestrutura é criptografada e operamos em total conformidade com a Lei Geral de Proteção de Dados (LGPD), garantindo que as consultas sejam feitas de forma ética e legal.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-brand-electric rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-brand-electric/30">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-40 h-40 border-4 border-white rounded-full -ml-24 -mt-24" />
            <div className="absolute bottom-0 right-0 w-60 h-60 border-4 border-white rounded-full -mr-40 -mb-40" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl mb-8">Venda com segurança e blinde sua loja contra prejuízos.</h2>
            <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
              Junte-se a centenas de lojistas de veículos que utilizam o Liberado para crescer com proteção total.
            </p>
            <div className="flex justify-center">
              <a 
                href="#"
                onClick={handleRDTrigger}
                className="bg-brand-cta text-brand-deep px-12 py-5 rounded-full font-bold text-lg hover:bg-brand-cta-hover transition-all shadow-xl flex items-center gap-3"
              >
                Falar com especialista no WhatsApp <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  ) : (
    <AboutPage />
  )}

      {/* Footer */}
      <footer className="bg-slate-50 pt-20 pb-10 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2 lg:col-span-2">
              <Logo className="mb-6" />
              <p className="text-slate-500 text-sm max-w-xs leading-relaxed mb-6">
                Blinde sua loja de veículos contra golpes e inadimplência. Verificação completa de clientes em segundos.
              </p>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/company/liberadoapp/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-electric hover:text-white transition-all">
                  <Linkedin size={20} />
                </a>
                <a href="https://www.instagram.com/liberadoapp/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-electric hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="https://www.youtube.com/@Liberadoapp-ts4tn" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-electric hover:text-white transition-all">
                  <Youtube size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-brand-deep mb-6">Produto</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#solucao" className="hover:text-brand-electric">Funcionalidades</a></li>
                <li><a href={API_DOCS_LINK} target="_blank" rel="noreferrer" className="hover:text-brand-electric">API Docs</a></li>
                <li><a href="#precos" className="hover:text-brand-electric">Preços</a></li>
                <li><a href="#como-funciona" className="hover:text-brand-electric">Integrações</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-brand-deep mb-6">Segmentos</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><span className="hover:text-brand-electric cursor-default">Concessionárias</span></li>
                <li><span className="hover:text-brand-electric cursor-default">Lojas Multimarcas</span></li>
                <li><span className="hover:text-brand-electric cursor-default">Financeiras</span></li>
                <li><span className="hover:text-brand-electric cursor-default">Frotistas</span></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-brand-deep mb-6">Empresa</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><button onClick={() => setPage('about')} className="hover:text-brand-electric">Sobre nós</button></li>
                <li><a href="#" className="hover:text-brand-electric">Carreiras</a></li>
                <li><a href="#" onClick={handleRDTrigger} className="hover:text-brand-electric">Contato</a></li>
                <li><a href="#" className="hover:text-brand-electric">Blog</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <p>© 2026 Liberado App. Todos os direitos reservados.</p>
            <div className="flex gap-8">
              <a href="https://www.liberadoapp.com/termos-de-uso/" target="_blank" rel="noreferrer" className="hover:text-brand-deep">Termos de Uso</a>
              <a href="https://www.liberadoapp.com/politica-e-privacidade/" target="_blank" rel="noreferrer" className="hover:text-brand-deep">Privacidade</a>
              <a href="https://www.liberadoapp.com/politica-e-privacidade/" target="_blank" rel="noreferrer" className="hover:text-brand-deep">LGPD</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
