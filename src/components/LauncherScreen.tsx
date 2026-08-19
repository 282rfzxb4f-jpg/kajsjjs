import React, { useState, useEffect, useRef } from 'react';
import { UserAccount, LauncherSettings, MinecraftServer, CheatConfig, CheatScript, NewsItem } from '../types';
import { DEFAULT_SERVERS } from '../data/modulesData';
import { OFFICIAL_CONFIGS, OFFICIAL_SCRIPTS, LAUNCHER_NEWS } from '../data/launcherData';
import { 
  Play, 
  Globe, 
  Users, 
  Sliders, 
  Sparkles, 
  Zap, 
  ChevronRight,
  UserCheck,
  Cpu,
  HardDrive,
  Settings,
  Flame,
  CheckCircle2,
  ShieldCheck,
  Terminal,
  Layers,
  ChevronDown,
  RefreshCw,
  Languages,
  Minus,
  Lock,
  Boxes,
  Sword,
  Activity,
  Crown,
  Key,
  Download,
  Copy,
  Code,
  FileCode,
  FolderOpen,
  Share2,
  Star,
  Check,
  Radio,
  Gamepad2,
  Wifi,
  Database,
  ExternalLink,
  Shield,
  HelpCircle,
  Eye,
  SlidersHorizontal,
  X,
  Plus,
  ThumbsUp,
  Trash2,
  BookOpen,
  MessageSquare,
  Shirt
} from 'lucide-react';
import { OnlineStats } from '../types';

interface LauncherScreenProps {
  activeAccount: UserAccount;
  launcherSettings: LauncherSettings;
  onUpdateLauncherSettings: (settings: Partial<LauncherSettings>) => void;
  onStartSingleplayer: () => void;
  onStartMultiplayer: (server: MinecraftServer) => void;
  onOpenAltManager: () => void;
  onOpenClickGUI: () => void;
  onOpenCosmetics: () => void;
  onOpenServerSelector: () => void;
  onOpenDevAdmin?: () => void;
  onOpenKeyAuth?: () => void;
  onOpenAuthModal?: () => void;
  onlineStats?: OnlineStats;
  themeColor: string;
  secondaryColor: string;
}

export const MINECRAFT_VERSIONS = [
  { id: '1.21.4', name: '1.21.4 (Delta Core v4.2 Fabric)', tag: 'Recommended', loader: 'Fabric 0.16.9 + Sodium + Iris', desc: 'Актуальная версия Minecraft с максимальной оптимизацией и поддержкой всех 60+ модулей и обходов GrimAC' },
  { id: '1.16.5', name: '1.16.5 (Delta Legacy Fabric/Forge)', tag: 'Legacy PvP', loader: 'Fabric 0.14.21 + Sodium / OptiFine', desc: 'Легендарная классическая версия для старых Анархий, турниров и серверов 1.16.5' }
];

export const BYPASS_PROFILES = [
  { id: 'grim_funtime', name: 'FunTime / ReallyWorld (GrimAC + Matrix 7)', desc: 'Полный обход эмуляции ротаций, AttackCooldown, JumpReset 0% и Velocity' },
  { id: 'vulcan_holy', name: 'HolyWorld / MST (Vulcan 2.8 + Polar)', desc: 'Специальный алгоритм эмуляции свингов, FakeLag и FastUse' },
  { id: 'anarchy_2b2t', name: '2b2t / Anarchy (NCP + Grim + PacketFly)', desc: 'Обход античитов на полет на элитрах, фаст-брейк и телепортацию' },
  { id: 'hypixel_watchdog', name: 'Hypixel (Watchdog + Intave Packet Spoof)', desc: 'Bypass с эмуляцией легитного пакета задержки и silent aimbot' },
  { id: 'legit_closet', name: 'Legit / Closet PvP (Staff Undetectable)', desc: 'Минимальные рейты для проверок персоналом в AnyDesk / Discord' }
];

export const LauncherScreen: React.FC<LauncherScreenProps> = ({
  activeAccount,
  launcherSettings,
  onUpdateLauncherSettings,
  onStartSingleplayer,
  onStartMultiplayer,
  onOpenAltManager,
  onOpenClickGUI,
  onOpenCosmetics,
  onOpenServerSelector,
  onOpenDevAdmin,
  onOpenKeyAuth,
  onOpenAuthModal,
  onlineStats,
  themeColor,
  secondaryColor
}) => {
  const [activeTab, setActiveTab] = useState<'main' | 'configs' | 'scripts' | 'bypasses' | 'settings' | 'news' | 'logs'>('main');
  const [isLaunching, setIsLaunching] = useState(false);
  const [launchProgress, setLaunchProgress] = useState(0);
  const [launchStatusText, setLaunchStatusText] = useState('');
  const [launchLogs, setLaunchLogs] = useState<string[]>([]);
  const [configsList, setConfigsList] = useState<CheatConfig[]>(OFFICIAL_CONFIGS);
  const [scriptsList, setScriptsList] = useState<CheatScript[]>(OFFICIAL_SCRIPTS);
  const [newsList, setNewsList] = useState<NewsItem[]>(LAUNCHER_NEWS);
  const [activeConfigCategory, setActiveConfigCategory] = useState<string>('All');
  const [loadedConfigId, setLoadedConfigId] = useState<string | null>('cfg_funtime_rage');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedScriptCode, setSelectedScriptCode] = useState<CheatScript | null>(null);
  const [discordRpcEnabled, setDiscordRpcEnabled] = useState(true);
  
  // News Publishing & Reading State
  const [isPublishingNews, setIsPublishingNews] = useState(false);
  const [selectedNewsArticle, setSelectedNewsArticle] = useState<NewsItem | null>(null);
  const [newsFilterTag, setNewsFilterTag] = useState<string>('All');
  const [newNewsTitle, setNewNewsTitle] = useState('');
  const [newNewsTag, setNewNewsTag] = useState<NewsItem['tag']>('Release');
  const [newNewsAuthor, setNewNewsAuthor] = useState(activeAccount.username || 'd3xcore');
  const [newNewsDesc, setNewNewsDesc] = useState('');
  const [newNewsContent, setNewNewsContent] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const lang = launcherSettings.language;
  const isRu = lang === 'ru';
  const isOwner = activeAccount.role === 'developer' || activeAccount.username.toLowerCase() === 'd3xcore' || activeAccount.badge === 'OWNER';
  const isDev = isOwner;

  // Show temporary toast notification
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Publish new News item
  const handlePublishNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNewsTitle.trim()) {
      showToast(isRu ? '❌ Введите заголовок новости' : '❌ Enter title');
      return;
    }
    if (!newNewsDesc.trim()) {
      showToast(isRu ? '❌ Введите краткое описание' : '❌ Enter short summary');
      return;
    }

    const now = new Date();
    const months = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'];
    const dateStr = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

    const newNews: NewsItem = {
      id: `news_${Date.now()}`,
      title: newNewsTitle.trim(),
      tag: newNewsTag,
      date: dateStr,
      author: newNewsAuthor.trim() || activeAccount.username,
      desc: newNewsDesc.trim(),
      content: newNewsContent.trim() || newNewsDesc.trim(),
      likes: 1
    };

    setNewsList(prev => [newNews, ...prev]);
    setIsPublishingNews(false);
    setNewNewsTitle('');
    setNewNewsDesc('');
    setNewNewsContent('');
    showToast(isRu ? '✅ Новость успешно опубликована!' : '✅ News published successfully!');
  };

  // Like News item
  const handleLikeNews = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNewsList(prev => prev.map(n => n.id === id ? { ...n, likes: (n.likes || 0) + 1 } : n));
    showToast(isRu ? '👍 Вы оценили новость!' : '👍 Liked news!');
  };

  // Delete News item
  const handleDeleteNews = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNewsList(prev => prev.filter(n => n.id !== id));
    if (selectedNewsArticle?.id === id) {
      setSelectedNewsArticle(null);
    }
    showToast(isRu ? '🗑 Новость удалена' : '🗑 News removed');
  };

  // Toggle Language
  const toggleLanguage = () => {
    onUpdateLauncherSettings({ language: isRu ? 'en' : 'ru' });
  };

  // Toggle Script
  const handleToggleScript = (scriptId: string) => {
    setScriptsList(prev => prev.map(s => s.id === scriptId ? { ...s, enabled: !s.enabled } : s));
    showToast(isRu ? 'Состояние скрипта обновлено' : 'Script status updated');
  };

  // Load CFG
  const handleLoadConfig = (cfg: CheatConfig) => {
    setLoadedConfigId(cfg.id);
    showToast(isRu ? `Конфиг "${cfg.name}" успешно загружен!` : `Config "${cfg.name}" loaded!`);
  };

  // Copy Config Code
  const handleCopyConfig = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast(isRu ? `Код конфига скопирован в буфер: ${code}` : `Config code copied: ${code}`);
  };

  // Launch Sequence Simulator
  const handleLaunchGame = (isSingleplayer = true, targetServer?: MinecraftServer) => {
    // LICENSE KEY CHECK: Without an active key or developer role, the game cannot launch
    if (!activeAccount.hasFullAccess && activeAccount.role !== 'developer' && activeAccount.username.toLowerCase() !== 'd3xcore') {
      if (onOpenKeyAuth) {
        onOpenKeyAuth();
        return;
      }
    }

    setIsLaunching(true);
    setLaunchProgress(5);
    setLaunchStatusText(isRu ? 'Инициализация Delta Native JVM & Проверка HWID...' : 'Initializing Delta Native JVM & HWID Check...');
    setLaunchLogs([
      `[Delta Launcher] Starting Delta Client for Minecraft ${launcherSettings.selectedVersion} (x64)...`,
      `[Delta Launcher] JVM Arguments: -Xmx${launcherSettings.ramMb}M -Xms${Math.floor(launcherSettings.ramMb / 2)}M ${launcherSettings.jvmArgs}`,
      `[Delta Launcher] User: ${activeAccount.username} (${activeAccount.type}) | Role: ${activeAccount.badge || activeAccount.role}`,
      `[Delta Launcher] HWID Bind: 8A4F-91C4-00E2-B9 | Master Auth Server: CONNECTED (14ms)`
    ]);

    const steps = [
      {
        progress: 25,
        ru: 'Проверка целостности ассетов Minecraft & Sodium Engine...',
        en: 'Verifying Minecraft assets & Sodium Engine hashes...',
        log: `[Delta Client] Assets verified (24,192 hashes OK). Engine: Fabric 0.16.9 + Sodium`
      },
      {
        progress: 50,
        ru: 'Внедрение Delta Bytecode Hook в JVM (GrimAC & Matrix Bypass)...',
        en: 'Injecting Delta Bytecode Hook into JVM (GrimAC & Matrix Bypass)...',
        log: `[Delta Core] Hook injected into net.minecraft.client.MinecraftClient successfully.`
      },
      {
        progress: 75,
        ru: 'Загрузка 60+ боевых модулей и Cloud CFG...',
        en: 'Loading 60+ combat modules and Cloud CFG...',
        log: `[Delta Modules] Registered Killaura, ElytraTarget, AutoTotem, Disabler, AutoBuy, GrimVelocity.`
      },
      {
        progress: 95,
        ru: 'Инициализация графического конвейера OpenGL 4.6 & Shaders...',
        en: 'Initializing OpenGL 4.6 graphics pipeline & Shaders...',
        log: `[Render Engine] Display resolution: ${launcherSettings.resolution}. Fullscreen: ${launcherSettings.fullscreen ? 'ON' : 'OFF'}`
      },
      {
        progress: 100,
        ru: 'Запуск игры!',
        en: 'Game Launched!',
        log: `[Delta Launcher] Ready. Entering ${isSingleplayer ? 'Singleplayer Arena' : (targetServer?.name || 'Multiplayer')}...`
      }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setLaunchProgress(step.progress);
        setLaunchStatusText(isRu ? step.ru : step.en);
        setLaunchLogs(prev => [...prev, step.log]);

        if (step.progress === 100) {
          setTimeout(() => {
            setIsLaunching(false);
            if (isSingleplayer) {
              onStartSingleplayer();
            } else if (targetServer) {
              onStartMultiplayer(targetServer);
            } else {
              onStartSingleplayer();
            }
          }, 450);
        }
      }, (idx + 1) * 350);
    });
  };

  // Animated background canvas (Cyberpunk Grid + Particles)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 3 + 1.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      color: Math.random() > 0.5 ? themeColor : '#3b82f6',
      alpha: Math.random() * 0.5 + 0.2
    }));

    const render = () => {
      ctx.fillStyle = '#060913';
      ctx.fillRect(0, 0, width, height);

      const grad = ctx.createRadialGradient(width / 2, height / 2, 80, width / 2, height / 2, width * 0.85);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.7)');
      grad.addColorStop(0.5, 'rgba(6, 9, 19, 0.95)');
      grad.addColorStop(1, '#020617');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw subtle grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      particles.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 85) {
            ctx.strokeStyle = themeColor;
            ctx.globalAlpha = (1 - dist / 85) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      ctx.globalAlpha = 1.0;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [themeColor]);

  const selectedVersionObj = MINECRAFT_VERSIONS.find(v => v.id === launcherSettings.selectedVersion) || MINECRAFT_VERSIONS[0];
  const selectedBypassObj = BYPASS_PROFILES.find(b => b.id === launcherSettings.bypassProfile) || BYPASS_PROFILES[0];
  const filteredConfigs = activeConfigCategory === 'All' 
    ? configsList 
    : configsList.filter(c => c.category === activeConfigCategory);

  return (
    <div className="relative w-screen h-screen overflow-hidden flex items-center justify-center p-2 sm:p-5 bg-slate-950 font-sans text-slate-100 select-none">
      {/* Background Animated Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Main EXE Launcher Window Container */}
      <div className="relative z-10 w-full max-w-6xl h-[95vh] max-h-[880px] rounded-3xl bg-slate-900/95 border border-white/15 shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        {/* 1. Desktop Window Titlebar (.exe Frameless Windows Header) */}
        <div className="h-11 px-4 bg-slate-950/85 border-b border-white/10 flex items-center justify-between text-xs text-slate-300">
          {/* Brand, Glyph & Version */}
          <div className="flex items-center gap-2.5">
            <div 
              style={{ background: `linear-gradient(135deg, ${themeColor}, ${secondaryColor})` }}
              className="w-5 h-5 rounded-md flex items-center justify-center text-white font-black text-xs shadow-sm shadow-purple-500/20"
            >
              Δ
            </div>
            <span className="font-extrabold tracking-wide text-white">DELTA CLIENT</span>
            <span className="text-slate-500 font-mono hidden sm:inline">|</span>
            <span className="text-slate-400 font-mono text-[11px] hidden sm:inline">
              PREMIUM MINECRAFT HVH UTILITY
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
              v1.21.4 (x64)
            </span>
          </div>

          {/* Quick Stats, HWID & Controls */}
          <div className="flex items-center gap-2.5">
            {/* HWID Hash pill */}
            <div className="hidden lg:flex items-center gap-1 text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-900 border border-white/5">
              <Key className="w-3 h-3 text-amber-400" />
              <span>HWID: 8A4F-****-00F1</span>
            </div>

            {/* Master Server Ping */}
            <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
              <Wifi className="w-3 h-3" />
              <span>RU-MSK (14ms)</span>
            </div>

            {/* Dynamic Online Counter Badge */}
            {onlineStats && (
              <div 
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono"
                title={isRu ? 'Онлайн игроков в Delta Client' : 'Active Delta Client players'}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-300 font-bold">{onlineStats.fakeOnline.toLocaleString()}</span>
                <span className={`text-[10px] font-bold ${onlineStats.lastDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  ({onlineStats.lastDelta >= 0 ? `+${onlineStats.lastDelta}` : `${onlineStats.lastDelta}`})
                </span>
              </div>
            )}

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-white/10 transition-colors cursor-pointer"
              title="Переключить язык / Switch Language"
            >
              <Languages className="w-3.5 h-3.5 text-blue-400" />
              <span>{isRu ? '🇷🇺 RU' : '🇬🇧 EN'}</span>
            </button>

            {/* Window Controls */}
            <div className="flex items-center gap-1.5 ml-1 border-l border-white/10 pl-2.5">
              <button className="w-3 h-3 rounded-full bg-amber-500/60 hover:bg-amber-500 transition-colors" title="Свернуть" />
              <button className="w-3 h-3 rounded-full bg-emerald-500/60 hover:bg-emerald-500 transition-colors" title="Развернуть" />
              <button className="w-3 h-3 rounded-full bg-red-500/60 hover:bg-red-500 transition-colors" title="Закрыть" />
            </div>
          </div>
        </div>

        {/* 2. Launcher Navigation Tabs Header */}
        <div className="px-5 py-2.5 bg-slate-950/50 border-b border-white/5 flex items-center justify-between flex-wrap gap-2">
          {/* Main Tabs */}
          <div className="flex items-center gap-1 flex-wrap">
            <button
              onClick={() => setActiveTab('main')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'main'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>{isRu ? 'Главная' : 'Play'}</span>
            </button>

            <button
              onClick={() => setActiveTab('configs')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'configs'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Database className="w-3.5 h-3.5 text-purple-400" />
              <span>{isRu ? 'CFG Клауд' : 'Cloud Configs'}</span>
              <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-purple-500/30 text-purple-200">5</span>
            </button>

            <button
              onClick={() => setActiveTab('scripts')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'scripts'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <FileCode className="w-3.5 h-3.5 text-amber-400" />
              <span>{isRu ? 'Скрипты (Lua/JS)' : 'Script Engine'}</span>
            </button>

            <button
              onClick={() => setActiveTab('bypasses')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'bypasses'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isRu ? 'Античит Bypasses' : 'AntiCheat Engine'}</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isRu ? 'ОЗУ & Оптимизация' : 'RAM & Tuning'}</span>
            </button>

            <button
              onClick={() => setActiveTab('news')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'news'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              <span>{isRu ? 'Новости' : 'News'}</span>
            </button>

            <button
              onClick={() => setActiveTab('logs')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'logs'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-slate-400" />
              <span>{isRu ? 'Консоль' : 'Console'}</span>
            </button>
          </div>

          {/* Right Action Controls: Dev Admin, Google Auth, User Badge */}
          <div className="flex items-center gap-2">
            {/* Developer Admin Button (d3xcore) */}
            {isDev && onOpenDevAdmin && (
              <button
                onClick={onOpenDevAdmin}
                className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-red-600/30 hover:bg-red-600/50 border border-red-500/50 text-xs font-black text-red-200 shadow-md shadow-red-500/20 transition-all cursor-pointer"
                title="Админ панель Создателя Delta Client (d3xcore)"
              >
                <span className="text-amber-300">👑</span>
                <span className="hidden sm:inline">Панель d3xcore</span>
              </button>
            )}

            {/* License Key Prompt if not activated */}
            {!activeAccount.hasFullAccess && onOpenKeyAuth && (
              <button
                onClick={onOpenKeyAuth}
                className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-xs font-bold text-amber-300 transition-all cursor-pointer animate-pulse"
                title="Активировать лицензионный ключ"
              >
                <Key className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Ввести ключ</span>
              </button>
            )}

            {/* Google / Account Auth Modal Button */}
            {onOpenAuthModal && (
              <button
                onClick={onOpenAuthModal}
                className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-white/10 text-xs font-semibold text-slate-200 transition-all cursor-pointer"
                title={activeAccount.isGoogleLinked ? `Привязан Google: ${activeAccount.googleEmail}` : "Войти / Привязать Google"}
              >
                <Users className="w-3.5 h-3.5 text-blue-400" />
                <span className="hidden md:inline">{activeAccount.isGoogleLinked ? 'Google ✅' : 'Вход / Google'}</span>
              </button>
            )}

            {/* User Profile Pill in Tab Bar */}
            <button
              onClick={onOpenAltManager}
              className="flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-white/10 text-xs transition-all group cursor-pointer"
              title={isRu ? 'Сменить аккаунт / ник' : 'Switch Account / Nick'}
            >
              <div className="w-5 h-5 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] text-white font-bold">
                {isDev ? '👑' : '👤'}
              </div>
              <span className="font-bold text-white group-hover:text-blue-300 transition-colors">
                {activeAccount.username}
              </span>
              {isOwner ? (
                <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-red-600/40 text-red-300 border border-red-500/50">
                  👑 OWNER
                </span>
              ) : activeAccount.hasFullAccess ? (
                <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-purple-500/20 text-purple-300 font-bold">
                  PRO
                </span>
              ) : null}
            </button>
          </div>
        </div>

        {/* 3. Main Launcher Tab Content Area */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 flex flex-col justify-between">
          
          {/* TAB 1: MAIN LAUNCH SCREEN */}
          {activeTab === 'main' && (
            <div className="space-y-6">
              {/* Top Banner Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Banner 1: Delta Engine */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-900/40 to-slate-900 border border-blue-500/20 shadow-xl flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
                  <div>
                    <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">
                      <Sparkles className="w-4 h-4" />
                      <span>{isRu ? 'Оригинальный чит-клиент' : 'Top Tier Minecraft Client'}</span>
                    </div>
                    <h3 className="text-xl font-extrabold text-white">Delta Client 1.21.4</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {isRu 
                        ? '60+ боевых модулей, непревзойденный Killaura с эмуляцией ротаций под GrimAC 2026 и автоматический снайпер AutoBuy.' 
                        : '60+ combat modules, unmatched Killaura with smooth rotation emulation for GrimAC 2026 and fast AutoBuy sniper.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-400 font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>GrimAC / Matrix 7 / Vulcan Bypass Active</span>
                  </div>
                </div>

                {/* Banner 2: Active Bypass Engine */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-900/40 to-slate-900 border border-purple-500/20 shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider mb-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{isRu ? 'Профиль Обхода' : 'Active Anti-Cheat Profile'}</span>
                    </div>
                    <h3 className="text-base font-bold text-white truncate">{selectedBypassObj.name}</h3>
                    <p className="text-xs text-slate-300 mt-1">
                      {selectedBypassObj.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('bypasses')}
                    className="mt-4 flex items-center justify-between text-xs font-bold text-purple-300 hover:text-purple-200 transition-colors pt-2 border-t border-white/10 cursor-pointer"
                  >
                    <span>{isRu ? 'Сменить профиль обхода' : 'Configure bypasses'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Banner 3: Cosmetics & 3D Capes Studio */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-pink-950/40 via-purple-950/40 to-slate-900 border border-pink-500/25 shadow-xl flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-pink-500/10 rounded-full blur-2xl group-hover:bg-pink-500/20 transition-all" />
                  <div>
                    <div className="flex items-center gap-2 text-pink-400 text-xs font-bold uppercase tracking-wider mb-1">
                      <Sparkles className="w-4 h-4" />
                      <span>{isRu ? 'Кастомизация & Студия' : 'Cosmetics & 3D Studio'}</span>
                    </div>
                    <h3 className="text-base font-bold text-pink-200">{isRu ? 'Плащи, Крылья & Шейдеры' : 'Capes, Wings & Shaders'}</h3>
                    <p className="text-xs text-slate-300 mt-1">
                      {isRu 
                        ? '3D анимированные плащи, крылья феникса/дракона, неоновые нимбы, трейлы частиц и Chams.' 
                        : '3D animated capes, dragon wings, neon halos, particle trails and custom Chams.'}
                    </p>
                  </div>
                  <button
                    onClick={onOpenCosmetics}
                    className="mt-4 flex items-center justify-between text-xs font-bold text-pink-300 hover:text-pink-200 transition-colors pt-2 border-t border-white/10 cursor-pointer"
                  >
                    <span>{isRu ? 'Открыть гардероб (Плащи / Крылья)' : 'Open Wardrobe (Capes & Wings)'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick Launch & Version Selection Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left 2 Cols: Version & Server Cards */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-blue-400" />
                      <span>{isRu ? 'Выбор версии Minecraft (1.16.5 – 1.21.4)' : 'Select Minecraft Version (1.16.5 – 1.21.4)'}</span>
                    </h4>
                    <span className="text-xs text-slate-400 font-mono">
                      {MINECRAFT_VERSIONS.length} {isRu ? 'версий доступно' : 'versions available'}
                    </span>
                  </div>

                  {/* Version Cards Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {MINECRAFT_VERSIONS.map(v => {
                      const isSelected = launcherSettings.selectedVersion === v.id;
                      return (
                        <div
                          key={v.id}
                          onClick={() => onUpdateLauncherSettings({ selectedVersion: v.id })}
                          className={`p-3 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                            isSelected
                              ? 'bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-500/20 scale-[1.02]'
                              : 'bg-slate-950/60 border-white/10 hover:border-white/20 hover:bg-slate-900/80'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold text-sm text-white">{v.id}</span>
                            <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                              isSelected ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'
                            }`}>
                              {v.tag}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono mt-1 line-clamp-1">{v.loader}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Quick Connect Popular Servers */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-bold text-slate-300 flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{isRu ? 'Быстрый вход на популярные серверы' : 'Quick Connect Popular Servers'}</span>
                      </h4>
                      <button
                        onClick={onOpenServerSelector}
                        className="text-xs text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
                      >
                        {isRu ? 'Все серверы →' : 'All servers →'}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {DEFAULT_SERVERS.slice(0, 4).map(srv => (
                        <button
                          key={srv.id}
                          onClick={() => handleLaunchGame(false, srv)}
                          className="p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-white/10 text-left transition-all group cursor-pointer"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-white group-hover:text-emerald-400 transition-colors truncate">{srv.name}</span>
                            <span className="text-[10px] font-mono text-emerald-400">{srv.ping}ms</span>
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono truncate mt-0.5">{srv.ip}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right 1 Col: Quick Control Sidebar */}
                <div className="p-4 rounded-2xl bg-slate-950/70 border border-white/10 flex flex-col justify-between space-y-3">
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                      {isRu ? 'Сводка параметров' : 'Launcher Summary'}
                    </h4>

                    <div className="space-y-2 text-xs font-mono">
                      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-white/5">
                        <span className="text-slate-400">{isRu ? 'Версия:' : 'Version:'}</span>
                        <span className="font-bold text-white">{selectedVersionObj.id}</span>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-white/5">
                        <span className="text-slate-400">{isRu ? 'Выделено ОЗУ:' : 'RAM Alloc:'}</span>
                        <span className="font-bold text-emerald-400">{launcherSettings.ramMb} MB</span>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-white/5">
                        <span className="text-slate-400">{isRu ? 'Сборщик мусора:' : 'GC Engine:'}</span>
                        <span className="font-bold text-blue-400">{launcherSettings.garbageCollector}</span>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-white/5">
                        <span className="text-slate-400">{isRu ? 'Discord RPC:' : 'Discord RPC:'}</span>
                        <span className={`font-bold ${discordRpcEnabled ? 'text-emerald-400' : 'text-slate-500'}`}>
                          {discordRpcEnabled ? 'АКТИВЕН' : 'ОТКЛЮЧЕН'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <button
                      onClick={onOpenAltManager}
                      className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-blue-400" />
                        <span>{isRu ? 'Менеджер Ников' : 'Alt Manager'}</span>
                      </span>
                      <span className="text-slate-400">→</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('configs')}
                      className="w-full py-2 px-3 rounded-xl bg-purple-900/30 hover:bg-purple-900/50 border border-purple-500/30 text-xs font-bold text-purple-200 flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Database className="w-3.5 h-3.5 text-purple-400" />
                        <span>{isRu ? 'Облачные Конфиги' : 'Cloud Configs'}</span>
                      </span>
                      <span className="text-purple-400 font-mono">CFG</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CLOUD CONFIGS MARKETPLACE */}
          {activeTab === 'configs' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                    <Database className="w-5 h-5 text-purple-400" />
                    <span>{isRu ? 'Cloud Конфигурации Delta Client' : 'Delta Client Cloud Config Marketplace'}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isRu 
                      ? 'Готовые боевые настройки под FunTime, ReallyWorld, HolyWorld и Hypixel от создателя d3xcore и сообщества' 
                      : 'Battle-tested cheat presets tailored for FunTime, ReallyWorld, HolyWorld and Hypixel'}
                  </p>
                </div>

                {/* Filter tags */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {['All', 'HvH Rage', 'Closet Legit', 'Anarchy', 'PvP Tournament'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveConfigCategory(cat)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeConfigCategory === cat
                          ? 'bg-purple-600 text-white shadow-md shadow-purple-500/30'
                          : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Config Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredConfigs.map(cfg => {
                  const isLoaded = loadedConfigId === cfg.id;
                  return (
                    <div 
                      key={cfg.id}
                      className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        isLoaded
                          ? 'bg-purple-950/40 border-purple-500 shadow-xl shadow-purple-500/10'
                          : 'bg-slate-950/60 border-white/10 hover:border-white/20 hover:bg-slate-900/80'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-extrabold text-sm text-white">{cfg.name}</h4>
                              {cfg.isOfficial && (
                                <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                  OFFICIAL
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-400 mt-1 font-mono">
                              <span>Сервер: <strong className="text-slate-200">{cfg.server}</strong></span>
                              <span>•</span>
                              <span>Автор: <strong className="text-blue-400">{cfg.author}</strong></span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 text-amber-400 text-xs font-bold font-mono">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{cfg.rating.toFixed(1)}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                          {cfg.description}
                        </p>

                        {/* Tags */}
                        <div className="flex items-center gap-1.5 flex-wrap mt-3">
                          {cfg.tags.map(t => (
                            <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-slate-900 text-slate-300 border border-white/5">
                              #{t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom action controls */}
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10 text-xs">
                        <span className="text-slate-400 font-mono">
                          ⬇ {cfg.downloads.toLocaleString()} загрузок
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleCopyConfig(cfg.configCode)}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-white/10 font-mono text-xs flex items-center gap-1 transition-colors cursor-pointer"
                            title="Скопировать код конфига"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>Код</span>
                          </button>

                          <button
                            onClick={() => handleLoadConfig(cfg)}
                            className={`px-4 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                              isLoaded
                                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-500/30'
                            }`}
                          >
                            {isLoaded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Загружен</span>
                              </>
                            ) : (
                              <>
                                <Download className="w-3.5 h-3.5" />
                                <span>Загрузить</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: SCRIPT ENGINE (Lua / JS) */}
          {activeTab === 'scripts' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                    <FileCode className="w-5 h-5 text-amber-400" />
                    <span>{isRu ? 'Delta Script Engine (Lua / JavaScript)' : 'Delta Script Engine (Lua / JavaScript)'}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isRu 
                      ? 'Пользовательские скрипты для обхода античитов, автоматизации боевых комбо и кастомного рендера' 
                      : 'Execute custom Lua & JS scripts with full JVM Bytecode access for anticheat bypasses & automation'}
                  </p>
                </div>
                <button
                  onClick={() => showToast(isRu ? 'Папка /delta/scripts/ открыта' : 'Folder /delta/scripts/ opened')}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-white/10 flex items-center gap-1.5 cursor-pointer"
                >
                  <FolderOpen className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isRu ? 'Открыть папку скриптов' : 'Open Scripts Dir'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scriptsList.map(sc => (
                  <div 
                    key={sc.id}
                    className="p-4 rounded-2xl bg-slate-950/70 border border-white/10 hover:border-white/20 flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono font-black px-2 py-0.5 rounded ${
                            sc.type === 'lua' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}>
                            {sc.type.toUpperCase()}
                          </span>
                          <h4 className="font-extrabold text-sm text-white font-mono">{sc.name}</h4>
                        </div>

                        {/* Enable/Disable Toggle */}
                        <button
                          onClick={() => handleToggleScript(sc.id)}
                          className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${
                            sc.enabled ? 'bg-emerald-600' : 'bg-slate-800'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-0.5 ${
                            sc.enabled ? 'left-5' : 'left-1'
                          }`} />
                        </button>
                      </div>

                      <p className="text-xs text-slate-300 mt-2">
                        {sc.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                        <span>Автор: <strong className="text-slate-200">{sc.author}</strong></span>
                        <button
                          onClick={() => setSelectedScriptCode(sc)}
                          className="text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer font-bold"
                        >
                          <Code className="w-3.5 h-3.5" />
                          <span>Просмотр кода</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ANTI-CHEAT BYPASSES */}
          {activeTab === 'bypasses' && (
            <div className="space-y-4">
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>{isRu ? 'Профили обхода античитов (Anti-Cheat Bypass Matrix)' : 'Anti-Cheat Bypass Engine Profiles'}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isRu 
                    ? 'Специализированные хуки пакетов движения, атаки и инвентаря для разных античит-систем' 
                    : 'Specialized movement, attack raycast and inventory packet hooks tailored for major anticheat engines'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {BYPASS_PROFILES.map(b => {
                  const isSelected = launcherSettings.bypassProfile === b.id;
                  return (
                    <div
                      key={b.id}
                      onClick={() => onUpdateLauncherSettings({ bypassProfile: b.id })}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'bg-emerald-950/40 border-emerald-500 shadow-xl shadow-emerald-500/10 scale-[1.01]'
                          : 'bg-slate-950/60 border-white/10 hover:border-white/20 hover:bg-slate-900/80'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <h4 className="font-extrabold text-sm text-white">{b.name}</h4>
                          {isSelected && (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>{isRu ? 'Активен' : 'Active'}</span>
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-300 mt-1.5">{b.desc}</p>
                      </div>

                      <div className="flex items-center gap-3 mt-3 pt-2 border-t border-white/5 text-[11px] font-mono text-slate-400">
                        <span className="text-emerald-400 font-bold">GrimAC 2026 Compatible</span>
                        <span>•</span>
                        <span className="text-blue-400">Silent Rotation</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: MEMORY & JVM SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-blue-400" />
                    <span>{isRu ? 'Настройки памяти (RAM) & Java Virtual Machine' : 'Memory Allocation (RAM) & JVM Settings'}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isRu 
                      ? 'Оптимизируйте распределение оперативной памяти и аргументов для максимального FPS и отсутствия лагов' 
                      : 'Optimize RAM allocation and JVM flags for maximum FPS, zero stutters and clean memory cycling'}
                  </p>
                </div>
                <button
                  onClick={() => onUpdateLauncherSettings({ ramMb: 8192, garbageCollector: 'G1GC' })}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-blue-400 border border-blue-500/20 cursor-pointer"
                >
                  {isRu ? 'Сбросить на рекомендуемые' : 'Reset to Recommended'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left: RAM Slider & Presets */}
                <div className="p-5 rounded-2xl bg-slate-950/70 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-white flex items-center gap-2">
                      <HardDrive className="w-4 h-4 text-emerald-400" />
                      <span>{isRu ? 'Выделение оперативной памяти (Xmx)' : 'Allocated RAM (Xmx Heap)'}</span>
                    </span>
                    <span className="text-base font-mono font-black text-emerald-400 px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/30">
                      {launcherSettings.ramMb} MB ({Math.round(launcherSettings.ramMb / 1024)} GB)
                    </span>
                  </div>

                  {/* Range Slider */}
                  <div className="space-y-2">
                    <input
                      type="range"
                      min={2048}
                      max={32768}
                      step={1024}
                      value={launcherSettings.ramMb}
                      onChange={e => onUpdateLauncherSettings({ ramMb: Number(e.target.value) })}
                      className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>2 GB (Min)</span>
                      <span>8 GB (Recommended)</span>
                      <span>16 GB (Heavy Shaders)</span>
                      <span>32 GB (Max)</span>
                    </div>
                  </div>

                  {/* Quick Preset Buttons */}
                  <div className="flex items-center gap-2 pt-2 flex-wrap">
                    <span className="text-xs text-slate-400">{isRu ? 'Быстрый выбор:' : 'Presets:'}</span>
                    {[4096, 6144, 8192, 12288, 16384, 24576, 32768].map(ram => (
                      <button
                        key={ram}
                        onClick={() => onUpdateLauncherSettings({ ramMb: ram })}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                          launcherSettings.ramMb === ram
                            ? 'bg-emerald-600 text-white shadow-md'
                            : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-white/10'
                        }`}
                      >
                        {ram / 1024}G
                      </button>
                    ))}
                  </div>

                  {/* Garbage Collector Selector */}
                  <div className="pt-3 border-t border-white/10 space-y-2">
                    <label className="block text-xs font-bold text-slate-300">
                      {isRu ? 'Алгоритм сборки мусора (Garbage Collector):' : 'Garbage Collector Algorithm:'}
                    </label>
                    <select
                      value={launcherSettings.garbageCollector}
                      onChange={e => onUpdateLauncherSettings({ garbageCollector: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="G1GC">G1GC (Рекомендуется для 4-16 GB / Стабильный FPS)</option>
                      <option value="ZGC">ZGC (Сверхнизкие задержки / Для мощных процессоров)</option>
                      <option value="Shenandoah">Shenandoah GC (Конкурентная сборка без фризов)</option>
                      <option value="ParallelGC">ParallelGC (Максимальная пропускная способность)</option>
                    </select>
                  </div>
                </div>

                {/* Right: Java Runtime, Custom Flags & Optimizations */}
                <div className="p-5 rounded-2xl bg-slate-950/70 border border-white/10 space-y-4">
                  <h4 className="font-extrabold text-sm text-white flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-purple-400" />
                    <span>{isRu ? 'Путь к Java & Аргументы' : 'Java Runtime & Custom Flags'}</span>
                  </h4>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-400">
                      {isRu ? 'Исполняемый файл Java:' : 'Java Executable Path:'}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={launcherSettings.javaPath}
                        onChange={e => onUpdateLauncherSettings({ javaPath: e.target.value })}
                        className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none"
                      />
                      <button 
                        onClick={() => onUpdateLauncherSettings({ javaPath: 'C:\\Program Files\\Zulu\\zulu-21-jdk\\bin\\javaw.exe' })}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 cursor-pointer"
                      >
                        {isRu ? 'Zulu 21' : 'Zulu 21'}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-400">
                      {isRu ? 'Пользовательские аргументы JVM:' : 'Custom JVM Arguments:'}
                    </label>
                    <textarea
                      rows={2}
                      value={launcherSettings.jvmArgs}
                      onChange={e => onUpdateLauncherSettings({ jvmArgs: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Display & Resolution Settings */}
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">
                        {isRu ? 'Разрешение окна:' : 'Resolution:'}
                      </label>
                      <select
                        value={launcherSettings.resolution}
                        onChange={e => onUpdateLauncherSettings({ resolution: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none"
                      >
                        <option value="1920x1080">1920x1080 (FHD 1080p)</option>
                        <option value="2560x1440">2560x1440 (2K QHD)</option>
                        <option value="3840x2160">3840x2160 (4K UHD)</option>
                        <option value="1280x720">1280x720 (HD 720p)</option>
                      </select>
                    </div>

                    <div className="flex flex-col justify-end">
                      <label className="flex items-center gap-2 p-2 rounded-xl bg-slate-900 border border-white/10 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={launcherSettings.fullscreen}
                          onChange={e => onUpdateLauncherSettings({ fullscreen: e.target.checked })}
                          className="rounded accent-blue-600"
                        />
                        <span className="text-xs font-bold text-white">{isRu ? 'Полноэкранный режим' : 'Fullscreen'}</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: CHANGELOG & INTERACTIVE NEWS SYSTEM */}
          {activeTab === 'news' && (
            <div className="space-y-5">
              {/* Header & Controls */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 flex-wrap gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                    <Flame className="w-5 h-5 text-amber-400" />
                    <span>{isRu ? 'Новости & Анонсы Delta Client' : 'Delta Client News & Announcements'}</span>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {newsList.length}
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isRu ? 'Актуальные обновления, релизы обходов и возможность публиковать свои посты' : 'Latest updates, bypass releases and community announcements'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Write News Button */}
                  <button
                    onClick={() => {
                      setNewNewsAuthor(activeAccount.username);
                      setIsPublishingNews(true);
                    }}
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isRu ? 'Написать новость' : 'Publish News'}</span>
                  </button>
                </div>
              </div>

              {/* Tag Filters */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {['All', 'Promo', 'Release', 'Bypass', 'Event', 'Features'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setNewsFilterTag(tag)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      newsFilterTag === tag
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {tag === 'All' ? (isRu ? 'Все новости' : 'All') : tag}
                  </button>
                ))}
              </div>

              {/* News Publish Form Modal */}
              {isPublishingNews && (
                <div className="p-5 rounded-2xl bg-slate-950/90 border border-blue-500/40 shadow-2xl space-y-4 animate-in fade-in">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <h4 className="font-extrabold text-sm text-white flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-blue-400" />
                      <span>{isRu ? 'Создание новой публикации' : 'Create New Announcement'}</span>
                    </h4>
                    <button 
                      onClick={() => setIsPublishingNews(false)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handlePublishNews} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-xs font-bold text-slate-300">{isRu ? 'Заголовок новости:' : 'Title:'}</label>
                        <input
                          type="text"
                          required
                          placeholder={isRu ? 'Например: Вышел новый обход для FunTime!' : 'E.g., New bypass released!'}
                          value={newNewsTitle}
                          onChange={e => setNewNewsTitle(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-300">{isRu ? 'Категория / Тег:' : 'Category / Tag:'}</label>
                        <select
                          value={newNewsTag}
                          onChange={e => setNewNewsTag(e.target.value as any)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                        >
                          <option value="Release">Release (Релиз)</option>
                          <option value="Update">Update (Обновление)</option>
                          <option value="Bypass">Bypass (Обход)</option>
                          <option value="Promo">Promo (Акция)</option>
                          <option value="Event">Event (Ивент)</option>
                          <option value="Features">Features (Модули)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-300">{isRu ? 'Краткое превью (1-2 предложения):' : 'Short Preview:'}</label>
                      <input
                        type="text"
                        required
                        placeholder={isRu ? 'Краткое описание для карточки в списке...' : 'Short description for list card...'}
                        value={newNewsDesc}
                        onChange={e => setNewNewsDesc(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-300">{isRu ? 'Полный текст статьи / патчноута:' : 'Full Article Content:'}</label>
                      <textarea
                        rows={4}
                        placeholder={isRu ? 'Подробности обновления, список изменений, новые функции...' : 'Full details, changelog, new features...'}
                        value={newNewsContent}
                        onChange={e => setNewNewsContent(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => setIsPublishingNews(false)}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                      >
                        {isRu ? 'Отмена' : 'Cancel'}
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md shadow-blue-500/25 cursor-pointer"
                      >
                        {isRu ? 'Опубликовать в лаунчер' : 'Publish to Launcher'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* News Articles Grid */}
              <div className="space-y-3">
                {newsList
                  .filter(n => newsFilterTag === 'All' || n.tag === newsFilterTag)
                  .map(n => {
                    const isPromo = n.tag === 'Promo';
                    const isRelease = n.tag === 'Release';
                    const isBypass = n.tag === 'Bypass';

                    return (
                      <div 
                        key={n.id} 
                        onClick={() => setSelectedNewsArticle(n)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                          isPromo
                            ? 'bg-gradient-to-r from-purple-950/40 via-slate-950/70 to-pink-950/40 border-pink-500/40 shadow-lg shadow-pink-500/5 hover:border-pink-400'
                            : 'bg-slate-950/70 border-white/10 hover:border-white/20 hover:bg-slate-900/80'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg border ${
                                isPromo 
                                  ? 'bg-pink-500/20 text-pink-300 border-pink-500/40' 
                                  : isRelease
                                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                                  : isBypass
                                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              }`}>
                                {n.tag}
                              </span>

                              <h4 className="font-extrabold text-sm text-white">{n.title}</h4>
                            </div>

                            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                              <span>✍️ {n.author}</span>
                              <span>•</span>
                              <span>{n.date}</span>
                            </div>
                          </div>

                          <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                            {n.desc}
                          </p>
                        </div>

                        {/* Card Footer: Likes, Read Button, Delete */}
                        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/5 text-xs">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => handleLikeNews(n.id, e)}
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                              title="Оценить новость"
                            >
                              <ThumbsUp className="w-3.5 h-3.5 text-blue-400" />
                              <span className="font-bold text-[11px]">{n.likes || 1}</span>
                            </button>

                            <button
                              onClick={() => setSelectedNewsArticle(n)}
                              className="flex items-center gap-1 text-[11px] font-bold text-blue-400 hover:text-blue-300 transition-colors"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>{isRu ? 'Читать подробнее' : 'Read more'}</span>
                            </button>
                          </div>

                          {(isOwner || n.author === activeAccount.username) && (
                            <button
                              onClick={(e) => handleDeleteNews(n.id, e)}
                              className="p-1 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                              title="Удалить новость"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Full News Reader Modal */}
              {selectedNewsArticle && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
                  <div className="relative w-full max-w-2xl bg-slate-900 border border-white/15 rounded-3xl p-6 shadow-2xl space-y-4 max-h-[80vh] overflow-y-auto">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                          {selectedNewsArticle.tag}
                        </span>
                        <h3 className="text-lg font-extrabold text-white">{selectedNewsArticle.title}</h3>
                        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                          <span>Автор: <strong className="text-white">{selectedNewsArticle.author}</strong></span>
                          <span>•</span>
                          <span>{selectedNewsArticle.date}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedNewsArticle(null)}
                        className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                      {selectedNewsArticle.content || selectedNewsArticle.desc}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <button
                        onClick={(e) => handleLikeNews(selectedNewsArticle.id, e)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs cursor-pointer"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>Нравится ({selectedNewsArticle.likes || 1})</span>
                      </button>

                      <button
                        onClick={() => setSelectedNewsArticle(null)}
                        className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
                      >
                        {isRu ? 'Закрыть' : 'Close'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 7: LOGS */}
          {activeTab === 'logs' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-purple-400" />
                  <span>{isRu ? 'Консоль отладки и запуска' : 'Launcher Output Terminal'}</span>
                </h3>
                <button
                  onClick={() => setLaunchLogs([])}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  {isRu ? 'Очистить логи' : 'Clear Logs'}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-black/80 border border-white/10 font-mono text-xs text-emerald-400 space-y-1.5 h-64 overflow-y-auto">
                {launchLogs.length === 0 ? (
                  <span className="text-slate-600">// {isRu ? 'Логи пусты. Нажмите "Начать игру" для запуска.' : 'Logs empty. Click "Start Game" to launch.'}</span>
                ) : (
                  launchLogs.map((log, i) => <div key={i}>{log}</div>)
                )}
              </div>
            </div>
          )}
        </div>

        {/* 4. Bottom Control Bar (Main Launch Button, Version Quick Select, Account) */}
        <div className="px-5 py-3.5 bg-slate-950/90 border-t border-white/10 flex items-center justify-between gap-4 flex-wrap">
          {/* Account Capsule */}
          <button
            onClick={onOpenAltManager}
            className="flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-white/10 transition-all group cursor-pointer"
            title={isRu ? 'Нажмите для смены ника' : 'Click to change nickname'}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 p-0.5 flex-shrink-0">
              <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center text-sm font-bold text-white">
                {isDev ? '👑' : '👤'}
              </div>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-slate-400 font-mono leading-none">
                {isRu ? 'Текущий аккаунт' : 'Logged in as'}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="font-extrabold text-sm text-white group-hover:text-blue-400 transition-colors">
                  {activeAccount.username}
                </span>
                {isOwner ? (
                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-red-600/40 text-red-300 border border-red-500/50">
                    👑 OWNER
                  </span>
                ) : activeAccount.hasFullAccess ? (
                  <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-purple-500/20 text-purple-300 font-bold">
                    PRO
                  </span>
                ) : (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {activeAccount.type}
                  </span>
                )}
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-white transition-transform ml-1" />
          </button>

          {/* Quick Version Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden sm:inline">{isRu ? 'Версия:' : 'Version:'}</span>
            <select
              value={launcherSettings.selectedVersion}
              onChange={e => onUpdateLauncherSettings({ selectedVersion: e.target.value })}
              className="px-3.5 py-2.5 rounded-2xl bg-slate-900 border border-white/15 text-xs font-bold text-white focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              {MINECRAFT_VERSIONS.map(v => (
                <option key={v.id} value={v.id}>
                  Minecraft {v.id} ({v.tag})
                </option>
              ))}
            </select>
          </div>

          {/* Big Glowing Launch Game Button */}
          <div className="flex items-center gap-3 flex-1 sm:flex-initial justify-end">
            <button
              onClick={() => handleLaunchGame(true)}
              disabled={isLaunching}
              style={{
                background: `linear-gradient(135deg, ${themeColor}, #4f46e5)`
              }}
              className="px-8 py-3.5 rounded-2xl font-black text-sm text-white shadow-2xl shadow-blue-500/40 hover:shadow-blue-500/60 flex items-center gap-3 transition-all transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer group disabled:opacity-50"
            >
              <Play className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
              <div className="flex flex-col text-left">
                <span className="text-sm font-black tracking-wide uppercase">
                  {isRu ? 'НАЧАТЬ ИГРУ' : 'START GAME'}
                </span>
                <span className="text-[10px] font-normal text-white/80 font-mono">
                  Minecraft {launcherSettings.selectedVersion}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* 5. Launching Animated Modal Overlay with Bytecode Injection */}
        {isLaunching && (
          <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
            <div className="w-full max-w-md p-6 rounded-3xl bg-slate-900/90 border border-white/15 shadow-2xl flex flex-col items-center space-y-4">
              {/* Spinner & Logo */}
              <div className="relative">
                <div 
                  style={{ background: `linear-gradient(135deg, ${themeColor}, ${secondaryColor})` }}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black text-white shadow-xl animate-pulse"
                >
                  Δ
                </div>
                <RefreshCw className="w-20 h-20 text-blue-400 absolute -inset-2 animate-spin opacity-40" />
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-white">
                  {isRu ? 'Инжекция Delta Client в Minecraft...' : 'Injecting Delta Client into Minecraft...'}
                </h3>
                <p className="text-xs text-slate-300 font-mono mt-1">
                  {launchStatusText}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full space-y-1.5">
                <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden border border-white/10">
                  <div 
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${launchProgress}%`,
                      background: `linear-gradient(90deg, ${themeColor}, #06b6d4)`
                    }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>{launchProgress}%</span>
                  <span>{activeAccount.username}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. Script Preview Modal */}
        {selectedScriptCode && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
            <div className="w-full max-w-2xl bg-slate-900 border border-white/15 rounded-3xl p-5 flex flex-col max-h-[85vh] shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-amber-400" />
                  <span className="font-bold text-sm text-white font-mono">{selectedScriptCode.name}</span>
                </div>
                <button
                  onClick={() => setSelectedScriptCode(null)}
                  className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-3 flex-1 overflow-y-auto p-4 rounded-xl bg-black font-mono text-xs text-emerald-400">
                <pre>{selectedScriptCode.codePreview}</pre>
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(selectedScriptCode.codePreview);
                    showToast(isRu ? 'Исходный код скрипта скопирован!' : 'Script code copied!');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isRu ? 'Скопировать скрипт' : 'Copy Script Code'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 7. Toast Notification Floating Box */}
        {toastMessage && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-2xl bg-purple-900/90 border border-purple-400/50 shadow-2xl text-white text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        )}

      </div>
    </div>
  );
};
