import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Home, 
  ShoppingBag, 
  Newspaper, 
  Mic2, 
  User, 
  LogOut, 
  Menu, 
  X,
  TrendingUp,
  DollarSign,
  Users,
  Package,
  ChevronRight,
  Play,
  ShoppingCart,
  MessageSquare,
  Mail,
  Search,
  Zap,
  Shield,
  Sword,
  History,
  Trophy,
  Flame,
  Bot,
  Send,
  Cpu,
  Map as MapIcon,
  Instagram,
  Facebook,
  Youtube
} from 'lucide-react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation,
  useParams,
  useNavigate
} from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { cn } from './lib/utils';
import { PODCAST_EPISODES, MAJOR_SPOILERS, HEROES, BANNERS, type Hero, type Banner } from './constants';
import { PodcastSpoilers } from './components/PodcastSpoilers';

const SACRED_TIMELINE_BANNER = "https://i.redd.it/392itkueov971.jpg";
const DOOM_FOREGROUND = "https://www.pngmart.com/files/22/Doctor-Doom-PNG-Transparent.png";
const DOOM_MASK_OVERLAY = "https://www.pngall.com/wp-content/uploads/15/Doctor-Doom-Mask-PNG-Images.png";
const HUD_OVERLAY = "https://www.pngall.com/wp-content/uploads/2018/04/Futuristic-PNG-Image.png";

// --- Components ---

// --- Components ---

const IronBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
    { text: "Sistemas online. Eu sou o IronBot. Como posso ajudar você hoje?", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput("");

    // Simple bot logic
    setTimeout(() => {
      let response = "Analisando dados do multiverso... ";
      const lowerMsg = userMsg.toLowerCase();

      if (lowerMsg.includes("destino") || lowerMsg.includes("doom")) {
        response += "Victor von Doom é agora a maior ameaça. Ele assumiu o controle de Latveria e está manipulando o multiverso.";
      } else if (lowerMsg.includes("hulk") || lowerMsg.includes("força")) {
        response += "O nível de força do Hulk é classificado como Nível 100 (Infinito). Recomendo manter distância se ele estiver irritado.";
      } else if (lowerMsg.includes("doomsday")) {
        response += "O Protocolo Doomsday foi ativado. Robert Downey Jr. retornou, mas não como o herói que conhecíamos.";
      } else if (lowerMsg.includes("vingadores") || lowerMsg.includes("entrar")) {
        response += "Para entrar nos Vingadores, você precisa de uma recomendação do Capitão América ou do Homem de Ferro. Ou apenas estar no lugar certo na hora errada.";
      } else if (lowerMsg.includes("oi") || lowerMsg.includes("olá")) {
        response += "Olá! Sou a IA de suporte da Stark Industries. Em que posso ser útil?";
      } else {
        response += "Desculpe, meus bancos de dados ainda estão sendo atualizados com informações do multiverso. Tente perguntar sobre o Hulk ou o Doutor Destino.";
      }

      setMessages(prev => [...prev, { text: response, isBot: true }]);
    }, 1000);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-20 h-20 bg-slate-950 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(255,0,0,0.4)] hover:scale-105 transition-all z-[100] border-2 border-yellow-600/50 overflow-hidden group perspective-1000"
      >
        {/* Inside the helmet (Tony's HUD/Glow) */}
        <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
           <motion.div 
             animate={{ 
               opacity: isOpen ? [0.4, 1, 0.4] : 0,
               scale: isOpen ? [1, 1.1, 1] : 0.8
             }}
             transition={{ repeat: Infinity, duration: 2 }}
             className="w-12 h-12 bg-blue-500 rounded-full blur-2xl"
           />
           <Cpu size={32} className={cn("text-blue-400 transition-opacity duration-500", isOpen ? "opacity-40" : "opacity-0")} />
        </div>

        {/* Faceplate (The Helmet Image) */}
        <motion.div
          animate={{ 
            y: isOpen ? -45 : 0,
            rotateX: isOpen ? 60 : 0,
            scale: isOpen ? 0.85 : 1,
            filter: isOpen ? "brightness(1.2)" : "brightness(1)"
          }}
          transition={{ 
            type: 'spring', 
            stiffness: 260, 
            damping: 20 
          }}
          className="absolute inset-0 z-10 origin-top"
        >
          <img 
            src="https://i.pinimg.com/originals/45/6b/f7/456bf7dd6501484a7ec4c8db095604c6.gif" 
            alt="IronBot" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-red-900/60 via-transparent to-transparent" />
          
          {/* Eyes Glow when closed */}
          <div className={cn(
            "absolute top-[45%] left-0 right-0 flex justify-center gap-6 transition-opacity duration-300",
            isOpen ? "opacity-0" : "opacity-100"
          )}>
            <div className="w-4 h-1.5 bg-white shadow-[0_0_15px_#fff,0_0_5px_#60a5fa] rounded-full animate-pulse" />
            <div className="w-4 h-1.5 bg-white shadow-[0_0_15px_#fff,0_0_5px_#60a5fa] rounded-full animate-pulse" />
          </div>
        </motion.div>

        {/* Nanotech particles effect on hover */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -20, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: i * 0.3 
              }}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full"
              style={{ 
                left: `${Math.random() * 100}%`, 
                top: `${Math.random() * 100}%` 
              }}
            />
          ))}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-28 right-8 w-80 md:w-96 h-[500px] glass-morphism rounded-3xl border border-white/10 shadow-2xl z-[100] flex flex-col overflow-hidden"
          >
            <div className="p-4 bg-red-600 flex items-center justify-between border-b border-yellow-500/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-yellow-500 overflow-hidden bg-white/10">
                  <img src="https://i.pinimg.com/originals/45/6b/f7/456bf7dd6501484a7ec4c8db095604c6.gif" alt="IronBot" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="font-black text-white text-sm tracking-widest uppercase">IronBot</h3>
                  <p className="text-[10px] text-yellow-400 font-bold animate-pulse">NANOTECH ONLINE</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: msg.isBot ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed",
                    msg.isBot 
                      ? "bg-white/5 text-gray-200 self-start border border-white/10" 
                      : "bg-red-600 text-white self-end ml-auto shadow-lg"
                  )}
                >
                  {msg.text}
                </motion.div>
              ))}
            </div>

            <div className="p-4 border-t border-white/10 bg-black/20">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Pergunte ao IronBot..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-red-500 transition-all"
                />
                <button 
                  onClick={handleSend}
                  className="p-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 glass-morphism z-50 flex items-center justify-between px-6 shadow-2xl">
      <div className="flex items-center gap-3">
        <div className="p-1 bg-white/5 rounded-lg border border-white/10">
          <img 
            src="data:image/jpeg;base64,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" 
            alt="Avenger Hub Logo" 
            className="w-12 h-10 object-contain" 
            referrerPolicy="no-referrer"
          />
        </div>
        <span className="font-display font-black text-2xl tracking-tighter hidden md:block text-white"> THE AVENGERS MULTIVERSE HUB</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-6 text-sm font-bold text-gray-400">
          <Link to="/" className="hover:text-doom-accent transition-colors">HOME</Link>
          <Link to="/shop" className="hover:text-doom-accent transition-colors">SHOP</Link>
          <Link to="/blog" className="hover:text-doom-accent transition-colors">BLOG</Link>
        </div>
        <button className="bg-doom-green hover:bg-doom-accent text-white px-6 py-2 rounded-full text-sm font-black transition-all transform hover:scale-105 shadow-lg shadow-doom-green/20">
          LOGIN
        </button>
      </div>
    </nav>
  );
};

const Sidebar = () => {
  const location = useLocation();
  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: ShoppingBag, label: 'Store', path: '/shop' },
    { icon: Newspaper, label: 'Notícias & Blog', path: '/blog' },
    { icon: Mic2, label: 'Podcast & Spoilers', path: '/#podcasts' },
    { icon: MapIcon, label: 'Mapa Marvel', path: '/map' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 glass-morphism hidden lg:flex flex-col p-4 z-40 shadow-2xl">
      <div className="flex-1 space-y-2 mt-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-4 rounded-xl transition-all group relative overflow-hidden",
              location.pathname === item.path 
                ? "bg-doom-green text-white shadow-xl shadow-doom-green/30" 
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            )}
          >
            {location.pathname === item.path && (
              <motion.div 
                layoutId="sidebar-active"
                className="absolute left-0 w-1 h-6 bg-doom-accent rounded-r-full"
              />
            )}
            <item.icon size={20} className={cn(location.pathname === item.path ? "text-white" : "group-hover:text-doom-accent transition-colors")} />
            <span className="font-bold tracking-tight">{item.label.toUpperCase()}</span>
          </Link>
        ))}
      </div>
      <div className="pt-4 border-t border-white/5">
        <button className="flex items-center gap-3 px-4 py-4 rounded-xl text-gray-500 hover:bg-red-500/10 hover:text-red-500 transition-all w-full group">
          <LogOut size={20} className="group-hover:rotate-12 transition-transform" />
          <span className="font-bold tracking-tight">SAIR</span>
        </button>
      </div>
    </aside>
  );
};

// --- Pages ---

const HomePage = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [showVideoModal, setShowVideoModal] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const filteredHeroes = HEROES.filter(hero => 
    hero.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hero.actor?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const current = BANNERS[currentBanner];

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Video Carousel / Banner */}
      <section className="relative h-[75vh] rounded-3xl overflow-hidden group shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentBanner}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full"
          >
            {current.type === 'video' ? (
              <div className="relative w-full h-full pointer-events-none scale-110">
                <iframe
                  src={`https://www.youtube.com/embed/${current.videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${current.videoId}&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3`}
                  className="w-full h-full object-cover"
                  allow="autoplay; encrypted-media"
                  title={current.title}
                />
                <div className="absolute inset-0 bg-black/40" />
              </div>
            ) : (
              <img 
                src={current.image} 
                className="w-full h-full object-cover"
                alt={current.title}
              />
            )}
          </motion.div>
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-gradient-to-t from-doom-dark via-transparent to-transparent" />
        
        <div className="absolute bottom-12 left-12 max-w-3xl space-y-6 z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1 bg-doom-green/80 backdrop-blur-md rounded-full text-[10px] font-black tracking-[0.2em] uppercase border border-white/10"
          >
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            Breaking News: {current.id.toUpperCase()}
          </motion.div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="space-y-4"
            >
              <h1 className="text-7xl font-display font-black tracking-tighter leading-[0.9] uppercase">
                {current.title.split(':').map((part, i) => (
                  <span key={i} className={i === 1 ? "text-doom-accent block" : "block"}>
                    {part}{i === 0 && current.title.includes(':') ? ':' : ''}
                  </span>
                ))}
              </h1>
              <p className="text-gray-300 text-xl font-light max-w-xl leading-relaxed">
                {current.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex gap-4 pt-4">
            <button 
              onClick={() => setShowVideoModal(current.videoId || null)}
              className="bg-white text-black px-10 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-doom-accent hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-2xl"
            >
              <Play size={20} fill="currentColor" /> Watch Trailer
            </button>
            <button 
              onClick={() => navigate(`/trailer/${current.id}`)}
              className="bg-white/5 backdrop-blur-xl border border-white/10 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2"
            >
              Learn More <ChevronRight size={18} />
            </button>
          </div>
        </div>
        
        {/* Carousel Indicators */}
        <div className="absolute bottom-12 right-12 flex flex-col gap-3 z-10">
          {BANNERS.map((banner, i) => (
            <button 
              key={banner.id}
              onClick={() => setCurrentBanner(i)}
              className="group flex items-center gap-4 text-right"
            >
              <span className={cn(
                "text-[10px] font-black tracking-widest transition-all opacity-0 group-hover:opacity-100",
                currentBanner === i ? "opacity-100 text-doom-accent" : "text-gray-500"
              )}>
                {banner.title}
              </span>
              <div className={cn(
                "w-12 h-1 rounded-full transition-all",
                currentBanner === i ? "bg-doom-accent w-16" : "bg-white/20 group-hover:bg-white/40"
              )} />
            </button>
          ))}
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideoModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-20 bg-black/90 backdrop-blur-2xl"
            onClick={() => setShowVideoModal(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,255,127,0.2)]"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowVideoModal(null)}
                className="absolute top-6 right-6 z-10 p-3 bg-black/50 hover:bg-red-500 rounded-full transition-all text-white"
              >
                <X size={24} />
              </button>
              <iframe
                src={`https://www.youtube.com/embed/${showVideoModal}?autoplay=1`}
                className="w-full h-full"
                allow="autoplay; encrypted-media; fullscreen"
                title="Trailer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Heroes Grid */}
      <section className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-4xl font-display font-black uppercase tracking-tighter">The Multiverse Team</h2>
            <p className="text-gray-400 font-medium tracking-wide">Assemble your squad from across the timelines.</p>
          </div>
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Search hero..." 
              value={searchTerm}
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pl-14 focus:outline-none focus:border-doom-accent transition-all w-full md:w-80 backdrop-blur-md"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-doom-accent transition-colors" />
          </div>
        </div>

        {Array.from(new Set(HEROES.map(h => h.team))).map(teamName => {
          const teamHeroes = filteredHeroes.filter(h => h.team === teamName);
          if (teamHeroes.length === 0) return null;

          return (
            <div key={teamName} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <h3 className="text-xl font-black uppercase tracking-[0.3em] text-doom-accent whitespace-nowrap">
                  {teamName}
                </h3>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                {teamHeroes.map((hero) => (
                  <Link 
                    key={hero.id} 
                    to={`/hero/${hero.id}`}
                    data-name={hero.name}
                    className="hero-card group relative aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl transition-all hover:-translate-y-3"
                  >
                    <img 
                      src={hero.image} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      alt={hero.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                    <div className="absolute bottom-6 left-6 right-6 space-y-1">
                      <p className="text-[10px] font-black text-doom-accent uppercase tracking-[0.2em]">{hero.actor}</p>
                      <h3 className="text-2xl font-display font-black leading-none uppercase tracking-tighter">{hero.name}</h3>
                    </div>
                    <div 
                      className="absolute inset-0 border-2 border-transparent group-hover:border-doom-green/30 rounded-3xl transition-all"
                      style={{ boxShadow: `inset 0 0 40px ${hero.color}33` }}
                    />
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <PodcastSpoilers />
    </div>
  );
};

const DashboardPage = () => {
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    fetch('/api/metrics')
      .then(res => res.json())
      .then(data => setMetrics(data))
      .catch(() => {
        // Fallback data if API fails
        setMetrics({
          revenue: 1250000,
          profit: 450000,
          growth: 15,
          salesData: [
            { name: 'Jan', value: 4000 },
            { name: 'Feb', value: 3000 },
            { name: 'Mar', value: 5000 },
            { name: 'Apr', value: 4500 },
            { name: 'May', value: 6000 },
            { name: 'Jun', value: 5500 },
          ]
        });
      });
  }, []);

  if (!metrics) return <div className="p-12 text-center">Loading Metrics...</div>;

  return (
    <div className="space-y-8 pb-20">
      <header>
        <h1 className="text-4xl font-display font-black">Business Dashboard</h1>
        <p className="text-gray-400">Real-time productivity and financial health metrics.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: `$${metrics.revenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-500' },
          { label: 'Net Profit', value: `$${metrics.profit.toLocaleString()}`, icon: TrendingUp, color: 'text-doom-accent' },
          { label: 'Active Fans', value: '1.2M', icon: Users, color: 'text-blue-500' },
          { label: 'Growth Rate', value: `+${metrics.growth}%`, icon: Package, color: 'text-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="glass-morphism p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-full">+12%</span>
            </div>
            <div>
              <p className="text-sm text-gray-400">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-morphism p-6 rounded-2xl space-y-6">
          <h3 className="text-xl font-bold">Revenue Projection</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics.salesData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00ff7f" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00ff7f" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                  itemStyle={{ color: '#00ff7f' }}
                />
                <Area type="monotone" dataKey="value" stroke="#00ff7f" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-morphism p-6 rounded-2xl space-y-6">
          <h3 className="text-xl font-bold">Top Selling Categories</h3>
          <div className="space-y-4">
            {[
              { name: 'HQS', value: 45, color: 'bg-doom-green' },
              { name: 'Apparel', value: 30, color: 'bg-blue-500' },
              { name: 'Collectibles', value: 25, color: 'bg-purple-500' },
            ].map((cat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{cat.name}</span>
                  <span className="text-gray-400">{cat.value}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", cat.color)} style={{ width: `${cat.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ShopPage = () => {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(() => {
        // Fallback products if API fails
        setProducts([
          { id: 1, name: 'Iron Man Mark 85 HQS', price: 2499.90, category: 'HQS', image: 'https://picsum.photos/seed/ironman/400/400' },
          { id: 2, name: 'Captain America Shield Replica', price: 899.90, category: 'Collectibles', image: 'https://picsum.photos/seed/shield/400/400' },
          { id: 3, name: 'Avengers Logo Hoodie', price: 189.90, category: 'Apparel', image: 'https://picsum.photos/seed/hoodie/400/400' },
          { id: 4, name: 'Thor Mjolnir Mug', price: 79.90, category: 'Canecas', image: 'https://picsum.photos/seed/mug/400/400' },
        ]);
      });
  }, []);

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-display font-black uppercase tracking-tighter">Fan Store</h1>
          <p className="text-gray-400">Exclusive gear for the ultimate Marvel fan.</p>
        </div>
        <div className="flex gap-2">
          {['All', 'HQS', 'Canecas', 'Bonés', 'Camisetas'].map(cat => (
            <button key={cat} className="px-4 py-2 rounded-full border border-white/10 hover:bg-doom-green transition-all text-sm font-medium">
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="glass-morphism rounded-2xl overflow-hidden group flex flex-col">
            <div className="aspect-square overflow-hidden relative">
              <img 
                src={product.image} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                alt={product.name}
              />
              <button className="absolute bottom-4 right-4 p-3 bg-doom-green rounded-xl shadow-xl transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                <ShoppingCart size={20} />
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
              <div>
                <p className="text-xs text-doom-accent font-bold uppercase tracking-widest">{product.category}</p>
                <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xl font-black">R$ {product.price.toFixed(2)}</span>
                <button className="text-sm font-bold text-gray-400 hover:text-white transition-colors">Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const BlogPage = () => {
  return (
    <div className="space-y-12 pb-20">
      <header className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-5xl font-display font-black uppercase tracking-tighter">Multiverse Hub</h1>
        <p className="text-gray-400">Spoilers, podcasts, and community chat. Stay ahead of the timeline.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Blog Section */}
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Newspaper className="text-doom-accent" /> Latest Spoilers
          </h2>
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <article key={i} className="glass-morphism p-6 rounded-2xl flex flex-col md:flex-row gap-6 group cursor-pointer">
                <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={`https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHjGug9PPoUqqc5DqpteKX0uqah-I6-ychF87IEEHm_w&s=10`} className="w-full h-full object-cover group-hover:scale-110 transition-all" />
                </div>
                <div className="space-y-2">
                  <div className="flex gap-2 text-xs font-bold text-doom-accent uppercase">
                    <span>Theory</span>
                    <span>•</span>
                    <span>5 min read</span>
                  </div>
                  <h3 className="text-xl font-bold group-hover:text-doom-accent transition-colors">Is Doctor Doom actually a variant of Tony Stark?</h3>
                  <p className="text-gray-400 line-clamp-2">The latest leaks from the set suggest a mind-bending connection between the new villain and our beloved Iron Man...</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Podcast & Chat */}
        <div className="space-y-8">
          <section className="glass-morphism p-6 rounded-2xl space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Mic2 className="text-doom-accent" /> Podcast Live
            </h2>
            <div className="aspect-video bg-black rounded-xl relative overflow-hidden group">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHjGug9PPoUqqc5DqpteKX0uqah-I6-ychF87IEEHm_w&s=10" className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-16 h-16 bg-doom-green rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all">
                  <Play fill="white" size={32} className="ml-1" />
                </button>
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="bg-red-600 px-2 py-1 rounded text-[10px] font-bold uppercase animate-pulse">Live</span>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold">Ep 42: The Doomsday Protocol</h4>
              <p className="text-sm text-gray-400">Discussing the return of RDJ and what it means for the MCU.</p>
            </div>
          </section>

          <section className="glass-morphism p-6 rounded-2xl h-[400px] flex flex-col">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
              <MessageSquare className="text-doom-accent" /> Fan Chat
            </h2>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {[
                { user: 'SpideyFan', msg: 'Doom is going to be insane!' },
                { user: 'StarkLover', msg: 'I still cant believe RDJ is back.' },
                { user: 'MarvelGeek', msg: 'The multiverse is breaking guys.' },
                { user: 'DoomRuler', msg: 'All hail Doom!' },
              ].map((chat, i) => (
                <div key={i} className="space-y-1">
                  <span className="text-xs font-bold text-doom-accent">{chat.user}</span>
                  <p className="text-sm bg-white/5 p-2 rounded-lg">{chat.msg}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-doom-green"
              />
              <button className="bg-doom-green p-2 rounded-lg">
                <ChevronRight size={20} />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const TrailerDetailPage = () => {
  const { id } = useParams();
  const banner = BANNERS.find(b => b.id === id);
  const navigate = useNavigate();

  if (!banner) return <div className="p-12 text-center">Trailer not found.</div>;

  return (
    <div className="space-y-12 pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-doom-accent transition-colors group"
      >
        <ChevronRight size={20} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
        <span className="font-bold uppercase tracking-widest text-sm">Voltar</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-black"
          >
            <iframe
              src={`https://www.youtube.com/embed/${banner.videoId}?autoplay=1`}
              className="w-full h-full"
              allow="autoplay; encrypted-media; fullscreen"
              title={banner.title}
            />
          </motion.div>

          <div className="space-y-6">
            <h1 className="text-5xl font-display font-black uppercase tracking-tighter text-doom-accent">
              {banner.title}
            </h1>
            <p className="text-2xl text-gray-300 font-light italic leading-relaxed">
              {banner.subtitle}
            </p>
            <div className="h-px w-full bg-white/10" />
            <div className="space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Newspaper className="text-doom-accent" /> Sinopse & Detalhes
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                {banner.description}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-morphism p-8 rounded-3xl border border-red-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Flame size={80} className="text-red-500" />
            </div>
            <h3 className="text-2xl font-display font-black text-red-500 flex items-center gap-2 mb-6">
              <Zap size={24} /> SPOILER ALERT
            </h3>
            <div className="space-y-4">
              <p className="text-gray-200 leading-relaxed font-medium">
                {banner.spoilers}
              </p>
              <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/20 text-xs text-red-400 italic">
                * Estas informações são baseadas em vazamentos e teorias da comunidade. Prossiga com cautela!
              </div>
            </div>
          </motion.div>

          <div className="glass-morphism p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Trophy className="text-doom-accent" /> Cenas Chave
            </h3>
            <ul className="space-y-4">
              {[
                "Introdução do novo antagonista",
                "Conexão com o multiverso estabelecida",
                "Retorno de personagens clássicos",
                "Dicas sobre o futuro da Fase 6"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-400 text-sm">
                  <div className="w-1.5 h-1.5 bg-doom-accent rounded-full mt-1.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const HeroEntranceAnimation = ({ heroId }: { heroId: string }) => {
  if (heroId === 'thor') {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0, 1, 0] }}
        transition={{ duration: 0.5, times: [0, 0.2, 0.4, 0.6, 1] }}
        className="fixed inset-0 bg-white z-[100] pointer-events-none mix-blend-overlay"
      />
    );
  }
  if (heroId === 'wolverine') {
    return (
      <div className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center">
        <motion.div 
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 1, 0] }}
          transition={{ duration: 0.8 }}
          className="w-full h-full flex items-center justify-center"
        >
          <svg width="400" height="400" viewBox="0 0 100 100" className="text-white/50">
            <motion.line x1="10" y1="10" x2="90" y2="90" stroke="currentColor" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
            <motion.line x1="90" y1="10" x2="10" y2="90" stroke="currentColor" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
          </svg>
        </motion.div>
      </div>
    );
  }
  if (heroId === 'hulk') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 1 }}
        animate={{ 
          opacity: [0, 0.5, 0],
          scale: [1, 1.1, 1],
          x: [0, -10, 10, -10, 10, 0],
          y: [0, 10, -10, 10, -10, 0]
        }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 bg-green-600 z-[100] pointer-events-none mix-blend-color"
      />
    );
  }
  if (heroId === 'ghost-rider') {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.8, 0.4, 1, 0] }}
        transition={{ duration: 1 }}
        className="fixed inset-0 bg-orange-600 z-[100] pointer-events-none mix-blend-screen"
      />
    );
  }
  if (heroId === 'iron-man') {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1, 0] }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 border-[40px] border-red-600/30 z-[100] pointer-events-none"
      />
    );
  }
  if (heroId === 'spider-man-tom' || heroId === 'spider-man-tobey' || heroId === 'spider-man-andrew') {
    return (
      <div className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center">
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
          transition={{ duration: 0.5 }}
          className="w-full h-full flex items-center justify-center"
        >
          <div className="w-64 h-64 border-4 border-white/20 rounded-full flex items-center justify-center">
            <div className="w-48 h-48 border-2 border-white/10 rounded-full flex items-center justify-center">
              <div className="w-32 h-32 border border-white/5 rounded-full" />
            </div>
          </div>
        </motion.div>
      </div>
    );
  }
  return null;
};

const HeroDetailPage = () => {
  const { id } = useParams();
  const hero = HEROES.find(h => h.id === id);
  const navigate = useNavigate();

  if (!hero) return <div className="p-12 text-center">Hero not found.</div>;

  const isDoom = hero.id === 'dr-doom';

  return (
    <div className="space-y-12 pb-20">
      <HeroEntranceAnimation heroId={hero.id} />
      
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-doom-accent transition-colors group"
      >
        <ChevronRight size={20} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
        <span className="font-bold uppercase tracking-widest text-sm">Voltar</span>
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "min-h-[70vh] rounded-3xl overflow-hidden relative flex flex-col lg:flex-row shadow-2xl",
          isDoom ? "border-2 border-doom-accent/30 doom-gradient" : "border border-white/10"
        )}
        style={{ background: isDoom ? undefined : `linear-gradient(135deg, ${hero.secondaryColor} 0%, ${hero.color} 100%)` }}
      >
        {/* Background Video/Image Overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img src="https://picsum.photos/seed/texture/1920/1080" className="w-full h-full object-cover mix-blend-overlay" />
        </div>

        <div className="lg:w-1/2 relative h-[50vh] lg:h-auto overflow-hidden">
          <motion.img 
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            src={hero.image} 
            className="w-full h-full object-cover" 
            alt={hero.name} 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/40" />
          {isDoom && (
            <div className="absolute top-8 left-8">
              <div className="bg-doom-green/80 backdrop-blur-md px-4 py-2 rounded-lg border border-doom-accent/50 flex items-center gap-2">
                <div className="w-2 h-2 bg-doom-accent rounded-full animate-pulse" />
                <span className="text-xs font-black uppercase tracking-widest text-white">Supreme Leader</span>
              </div>
            </div>
          )}
        </div>

        <div className="lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center space-y-8 bg-black/60 backdrop-blur-xl relative z-10">
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="space-y-2"
          >
            <div className="flex items-center gap-4">
              <span className="text-doom-accent font-black text-sm tracking-[0.3em] uppercase">{hero.actor}</span>
              <div className="h-px flex-1 bg-white/10" />
              <span className="bg-white/5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 text-gray-400">
                {hero.team}
              </span>
            </div>
            <h1 className={cn(
              "font-display font-black tracking-tighter uppercase leading-none",
              isDoom ? "text-7xl md:text-8xl text-doom-accent drop-shadow-[0_0_15px_rgba(0,255,127,0.5)]" : "text-6xl md:text-7xl text-white"
            )}>
              {hero.name}
            </h1>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed font-light italic">
              "{hero.description}"
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-black px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-doom-accent hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl">
                Watch Origin
              </button>
              <button className="bg-white/5 border border-white/10 px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                Comics Hub
              </button>
            </div>
          </motion.div>
          
          {/* Advanced Stats Grid */}
          <div className="grid grid-cols-3 gap-4 md:gap-6 pt-8">
            {[
              { label: 'Threat Level', val: isDoom ? 'OMEGA' : 'HIGH', color: isDoom ? 'text-red-500' : 'text-doom-accent' },
              { label: 'Multiverse ID', val: `#${Math.floor(Math.random() * 9999)}`, color: 'text-white' },
              { label: 'Status', val: 'ACTIVE', color: 'text-green-500' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="bg-white/5 p-4 md:p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all group"
              >
                <p className="text-[10px] uppercase text-gray-500 font-black tracking-widest mb-1">{stat.label}</p>
                <p className={cn("text-lg md:text-xl font-black tracking-tighter", stat.color)}>{stat.val}</p>
              </motion.div>
            ))}
          </div>

          {isDoom && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="pt-6 border-t border-white/10"
            >
              <p className="text-xs text-gray-500 font-medium">
                * This character is central to the Doomsday Protocol. Access restricted to Level 7 clearance.
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* New Hero Info Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Skills & Strength */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-morphism p-8 rounded-3xl space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3">
              <Zap className="text-doom-accent" /> Habilidades & Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {hero.skills.map((skill, i) => (
                <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-doom-green/20 transition-all">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3">
              <Shield className="text-doom-accent" /> Nível de Força
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-400 uppercase tracking-widest">Power Level</span>
                <span className="text-doom-accent">{hero.strengthLevel}%</span>
              </div>
              <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${hero.strengthLevel}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-doom-green to-doom-accent shadow-[0_0_15px_rgba(0,255,127,0.5)]"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Battle History & Epic Battle */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-morphism p-8 rounded-3xl space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3">
              <History className="text-doom-accent" /> Histórico de Batalhas
            </h3>
            <p className="text-gray-300 leading-relaxed">
              {hero.battleHistory}
            </p>
          </div>

          <div className="space-y-4 p-6 bg-white/5 rounded-2xl border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Trophy size={80} />
            </div>
            <h3 className="text-xl font-display font-bold flex items-center gap-3 text-doom-accent">
              <Sword size={20} /> Batalha Mais Irada
            </h3>
            <p className="text-lg font-bold text-white leading-tight">
              {hero.epicBattle}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const ProfilePage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="glass-morphism p-8 rounded-3xl flex flex-col md:flex-row items-center gap-8">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-doom-green p-1">
          <img src="https://media.licdn.com/dms/image/v2/C4D03AQEZWXJLDecnnQ/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1656634648374?e=1798070400&v=beta&t=iCNIj0yXFHesBJma5jXxCWWCVsE9El8czMU75mJI9PM" className="w-full h-full rounded-full object-cover" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-2">
          <h1 className="text-3xl font-bold">Johnatan Quenes</h1>
          <p className="text-gray-400">Avenger Hub Gold Member • Joined April 2024</p>
          <div className="flex justify-center md:justify-start gap-4 pt-2">
            <Instagram className="text-pink-500 cursor-pointer hover:scale-110 transition-all" />
            <Facebook className="text-blue-600 cursor-pointer hover:scale-110 transition-all" />
            <Youtube className="text-red-600 cursor-pointer hover:scale-110 transition-all" />
          </div>
        </div>
        <button className="bg-doom-green px-6 py-2 rounded-full font-bold">Edit Profile</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-morphism p-6 rounded-2xl space-y-4">
          <h3 className="text-xl font-bold">Recent Orders</h3>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                <div className="flex items-center gap-3">
                  <Package size={20} className="text-doom-accent" />
                  <div>
                    <p className="text-sm font-bold"> Doomsday #1</p>
                    <p className="text-xs text-gray-500">Delivered on 02/04/2026</p>
                  </div>
                </div>
                <span className="text-sm font-bold">R$ 49.90</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-morphism p-6 rounded-2xl space-y-4">
          <h3 className="text-xl font-bold">Favorite Heroes</h3>
          <div className="flex gap-3">
            {HEROES.slice(0, 4).map(hero => (
              <div key={hero.id} className="w-12 h-12 rounded-lg overflow-hidden border border-white/10">
                <img src={hero.image} className="w-full h-full object-cover" />
              </div>
            ))}
            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-xs font-bold text-gray-400">+5</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MarvelMapPage = () => {
  const allPhases = [
    { 
      saga: "Saga do Infinito",
      title: 'Fase 1', 
      subtitle: 'A Formação', 
      period: '2008-2012', 
      description: 'De Homem de Ferro (2008) a Os Vingadores (2012). Este ciclo foca na formação dos Vingadores e na ameaça de Thanos pelas Joias do Infinito.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtJySF0JrDkG2STAsSNy8jyNbm95vs9TVqBw&s'
    },
    { 
      saga: "Saga do Infinito",
      title: 'Fase 2', 
      subtitle: 'Expansão', 
      period: '2013-2015', 
      description: 'De Homem de Ferro 3 (2013) a Homem-Formiga (2015). Introduz os Guardiões da Galáxia.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQereYuYDp1iAy2hmMNgX6bvl_K2Zf08ukIOQ&s'
    },
    { 
      saga: "Saga do Infinito",
      title: 'Fase 3', 
      subtitle: 'Clímax', 
      period: '2016-2019', 
      description: 'De Capitão América: Guerra Civil (2016) a Homem-Aranha: Longe de Casa (2019). Inclui os eventos de Guerra Infinita e Ultimato.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZO8kW0ldRRu0XQ8SeBHVSOfND9q-Zf8uS4w&s'
    },
    { 
      saga: "Saga do Multiverso",
      title: 'Fase 4', 
      subtitle: 'Pós-Ultimato', 
      period: '2021-2022', 
      description: 'De Viúva Negra (2021) a Pantera Negra: Wakanda para Sempre (2022). Marcou a chegada das séries do Disney+.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3ER21TSyQT385aSG4BpykVT_7t0ezLsbNeA&s'
    },
    { 
      saga: "Saga do Multiverso",
      title: 'Fase 5', 
      subtitle: 'Exploração', 
      period: '2023-2025', 
      description: 'Iniciada com Homem-Formiga e a Vespa: Quantumania (2023), estendendo-se até o início de 2025.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvHFB17Kn9Qc892C7fzTV6t2Gh8mIEGZjtww&s'
    },
    { 
      saga: "Saga do Multiverso",
      title: 'Fase 6', 
      subtitle: 'Conclusão', 
      period: '2025-2027', 
      description: 'Começa em 2025 com The Fantastic Four: First Steps e deve culminar em Avengers: Secret Wars em 2027.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVqqAyudoe5PRlEcM9EP_TgKtislYX9lsQqw&s'
    },
  ];

  return (
    <div className="pb-32">
      {/* Hero Banner Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-20">
        {/* Background Image with Parallax-like effect */}
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0 bg-doom-dark"
        >
          {/* Main Background Image */}
          <img src={SACRED_TIMELINE_BANNER} alt="Sacred Timeline Background" className="w-full h-full object-cover opacity-100 brightness-110 contrast-125" />
          
          {/* Doctor Doom - Central Oversight Figure (On Top of Background) */}
          <motion.img 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.5 }}
            transition={{ delay: 1, duration: 1.5 }}
            src={DOOM_FOREGROUND}
            alt="Doctor Doom Foreground"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-auto object-contain z-30 mix-blend-screen pointer-events-none drop-shadow-[0_0_100px_rgba(0,255,127,0.5)]"
          />

          {/* Futuristic HUD/Scanner Overlay (On Top of Everything) */}
          <motion.img 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ delay: 1.5, duration: 2 }}
            src={HUD_OVERLAY}
            alt="HUD Display"
            className="absolute inset-0 w-full h-full object-cover z-40 opacity-20 mix-blend-color-dodge pointer-events-none"
          />

          {/* Floating Mask Details */}
          <motion.img 
            initial={{ x: -100, opacity: 0, rotate: -20 }}
            animate={{ x: 0, opacity: 0.3, rotate: -15 }}
            transition={{ delay: 1.8, duration: 1.5 }}
            src={DOOM_MASK_OVERLAY}
            alt="Doctor Doom Mask Side"
            className="absolute left-[-5%] top-0 w-[400px] h-auto object-contain z-30 mix-blend-lighten pointer-events-none blur-[2px]"
          />

          {/* Advanced Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-doom-dark via-transparent to-doom-dark/20 z-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-doom-dark via-transparent to-doom-dark z-25" />
        </motion.div>

        {/* Cinematic Particles/Lights */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-doom-accent/10 blur-[180px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-blue-500/5 blur-[220px] rounded-full animate-pulse delay-1000" />
        </div>

        {/* Scanner Effect overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,127,0.02)_1px,transparent_1px)] bg-[size:100%_4px] z-20 opacity-40" />

        {/* Content Container */}
        <div className="relative z-40 max-w-4xl px-4 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-doom-green/10 border border-doom-green/30 rounded-full text-[10px] font-black tracking-[0.3em] text-doom-accent uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-doom-green animate-ping" />
            Sacred Timeline Monitor
          </motion.div>
          
            <div className="relative py-14 px-20">
              {/* Specialized Tech Borders - more elaborate for Doom aesthetic */}
              <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-doom-accent rounded-tl-[3rem] shadow-[0_0_25px_rgba(0,255,127,0.5)] opacity-80" />
              <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-doom-accent rounded-br-[3rem] shadow-[0_0_25px_rgba(0,255,127,0.5)] opacity-80" />
              
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-doom-accent/40 rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-doom-accent/40 rounded-bl-xl" />
              
              <h1 className="text-7xl md:text-[10rem] font-display font-black uppercase tracking-tight leading-[0.8] italic">
                <span className="block text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] -rotate-1 relative z-10">Linha Temporal</span>
                <span className="block text-doom-accent drop-shadow-[0_0_50px_rgba(0,255,127,0.7)] rotate-1 mt-4 relative z-20">Sagrada</span>
              </h1>

              {/* Central Glitch Line */}
              <div className="absolute top-1/2 left-0 right-0 h-px bg-doom-accent/30 blur-sm animate-pulse" />
            </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed border-y border-white/5 py-4"
          >
            Uma jornada visual através das eras que moldaram o multiverso. Explore a cronologia épica do Marvel Cinematic Universe.
          </motion.p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 relative">
        {/* The Temporal Line moved inside a controlled container */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-doom-green via-blue-500 to-purple-600/0 -translate-x-1/2 opacity-20" />
        
        <div className="space-y-32">
          {allPhases.map((phase, i) => (
            <div key={i} className="relative">
              {/* Timeline Hub */}
              <div className="absolute left-1/2 -translate-x-1/2 top-10 w-12 h-12 bg-doom-dark border-2 border-doom-accent rounded-full flex items-center justify-center z-10 shadow-[0_0_20px_rgba(0,255,127,0.4)]">
                <span className="text-xs font-black text-doom-accent">{i + 1}</span>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
                className={cn(
                  "flex items-center w-full",
                  i % 2 === 0 ? "flex-row" : "flex-row-reverse"
                )}
              >
                {/* Content Card */}
                <div className="w-1/2 px-12 group">
                  <div className="glass-morphism rounded-[2rem] overflow-hidden border border-white/10 group-hover:border-doom-accent/50 transition-all duration-500 shadow-2xl relative">
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={phase.image} 
                        alt={phase.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                      <div className="absolute top-4 left-6">
                        <span className="text-sm font-black text-doom-accent bg-black/40 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 uppercase tracking-widest">
                          {phase.saga}
                        </span>
                      </div>
                      <div className="absolute bottom-6 left-8">
                        <span className="text-5xl font-display font-black text-white italic tracking-tighter uppercase drop-shadow-lg">
                          {phase.title}
                        </span>
                      </div>
                    </div>

                    <div className="p-8 space-y-4">
                      <div>
                        <h2 className="text-3xl font-black uppercase tracking-tight text-white group-hover:text-doom-accent transition-colors">
                          {phase.subtitle}
                        </h2>
                        <p className="text-doom-green font-black tracking-widest text-xs mt-1">{phase.period}</p>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-doom-accent/30 pl-4 py-1">
                        {phase.description}
                      </p>
                    </div>

                    {/* Decorative glow */}
                    <div className="absolute -inset-2 bg-doom-accent/0 group-hover:bg-doom-accent/5 rounded-[2.5rem] transition-all duration-500 -z-10" />
                  </div>
                </div>

                {/* Empty Half */}
                <div className="w-1/2" />
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* TVA Inspired Footer */}
      <footer className="text-center pt-24 opacity-30">
        <p className="text-[10px] font-black uppercase tracking-[0.5em]">For all time. Always.</p>
      </footer>
    </div>
  );
};

// --- Main App ---

const useAvengersTheme = () => {
  const location = useLocation();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Note: To use a real file, you should place 'avengers-theme.mp3' in the /public folder
    // For now, we'll use a placeholder or handle the logic
    if (!audioRef.current) {
      audioRef.current = new Audio('../src/audio/Avengers-Infinity-War.mp3'); // Placeholder
      audioRef.current.volume = 0.2;
    }

    const playTheme = () => {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {
          console.log("Audio playback blocked by browser. Interaction required.");
        });
      }
    };

    playTheme();
  }, [location.pathname]);
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  useAvengersTheme();
  
  return (
    <div className="min-h-screen bg-doom-dark text-white selection:bg-doom-green selection:text-white">
      <Navbar />
      <Sidebar />
      
      <main className="lg:ml-64 pt-24 px-6 md:px-12 max-w-[1600px] mx-auto">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/hero/:id" element={<HeroDetailPage />} />
            <Route path="/trailer/:id" element={<TrailerDetailPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/map" element={<MarvelMapPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      <IronBot />
    </div>
  );
}
