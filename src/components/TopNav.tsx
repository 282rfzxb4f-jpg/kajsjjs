import React from 'react';
import { 
  Sliders, 
  Move, 
  Sparkles, 
  Users, 
  FolderDown, 
  Sun, 
  Moon, 
  Swords, 
  Layers, 
  Home, 
  MessageSquare, 
  Globe,
  Shirt
} from 'lucide-react';
import { UserAccount, OnlineStats } from '../types';

interface TopNavProps {
  onOpenClickGUI: () => void;
  onOpenHUDEditor: () => void;
  onOpenCosmetics: () => void;
  onOpenAltManager: () => void;
  onOpenConfigs: () => void;
  onOpenMultiplayer: () => void;
  onOpenConsole: () => void;
  onOpenDevAdmin?: () => void;
  onOpenAuthModal?: () => void;
  onReturnToLauncher: () => void;
  isNight: boolean;
  onToggleDayNight: () => void;
  onAttack: () => void;
  activeModulesCount: number;
  themeColor: string;
  secondaryColor: string;
  activeAccount: UserAccount;
  onlineStats?: OnlineStats;
}

export const TopNav: React.FC<TopNavProps> = ({
  onOpenClickGUI,
  onOpenHUDEditor,
  onOpenCosmetics,
  onOpenAltManager,
  onOpenConfigs,
  onOpenMultiplayer,
  onOpenConsole,
  onOpenDevAdmin,
  onOpenAuthModal,
  onReturnToLauncher,
  isNight,
  onToggleDayNight,
  onAttack,
  activeModulesCount,
  themeColor,
  secondaryColor,
  activeAccount,
  onlineStats
}) => {
  const isOwner = activeAccount.role === 'developer' || activeAccount.username.toLowerCase() === 'd3xcore' || activeAccount.badge === 'OWNER';

  return (
    <header className="absolute top-0 left-0 right-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between bg-slate-950/75 backdrop-blur-xl border-b border-white/10 select-none">
      {/* Brand, Main Menu & ClickGUI Toggle */}
      <div className="flex items-center gap-2.5">
        {/* Main Menu Return */}
        <button
          onClick={onReturnToLauncher}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-xs font-semibold text-slate-300 transition-colors"
          title="Вернуться в главное меню (Launcher)"
        >
          <Home className="w-4 h-4 text-blue-400" />
          <span className="hidden sm:inline">Главная</span>
        </button>

        {/* ClickGUI toggle */}
        <button
          onClick={onOpenClickGUI}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-white/10 text-white shadow-lg transition-all group"
          title="Открыть ClickGUI (Горячая клавиша: Right Shift)"
        >
          <div
            style={{ background: `linear-gradient(135deg, ${themeColor}, ${secondaryColor})` }}
            className="w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs text-white shadow-md group-hover:scale-105 transition-transform"
          >
            Δ
          </div>
          <div className="flex flex-col text-left">
            <span className="font-extrabold text-xs tracking-wide">Delta ClickGUI</span>
            <span className="text-[10px] text-slate-400 font-mono">
              [RSHIFT] • {activeModulesCount} акт.
            </span>
          </div>
          <Sliders className="w-3.5 h-3.5 text-blue-400 ml-1" />
        </button>

        {/* Quick HUD Editor button */}
        <button
          onClick={onOpenHUDEditor}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 text-xs font-semibold text-slate-200 border border-white/10 transition-colors"
          title="Перетаскивать и настраивать элементы на экране"
        >
          <Move className="w-3.5 h-3.5 text-cyan-400" />
          <span>HUD Editor</span>
        </button>

        {/* Multiplayer server switch */}
        <button
          onClick={onOpenMultiplayer}
          className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 text-xs font-semibold text-slate-200 border border-white/10 transition-colors"
          title="Список серверов"
        >
          <Globe className="w-3.5 h-3.5 text-blue-400" />
          <span>Серверы</span>
        </button>

        {/* Chat / Console */}
        <button
          onClick={onOpenConsole}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 text-xs font-semibold text-slate-200 border border-white/10 transition-colors"
          title="Открыть консоль и чат [ . ]"
        >
          <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
          <span>Чат [ . ]</span>
        </button>
      </div>

      {/* Center Actions (Simulate Attack & Day/Night) */}
      <div className="flex items-center gap-2">
        <button
          onClick={onAttack}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs shadow-lg shadow-red-500/20 active:scale-95 transition-all"
          title="Нанести удар по врагу для теста KillAura и TargetHUD"
        >
          <Swords className="w-3.5 h-3.5" />
          <span>Удар [LMB]</span>
        </button>

        <button
          onClick={onToggleDayNight}
          className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-colors"
          title={isNight ? 'Включить День' : 'Включить Ночь'}
        >
          {isNight ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
        </button>
      </div>

      {/* Right User Profile, Online Counter & Actions */}
      <div className="flex items-center gap-2.5">
        {/* Fake Online Counter Pill */}
        {onlineStats && (
          <div 
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs font-mono"
            title="Онлайн пользователей Delta Client"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 font-bold">{onlineStats.fakeOnline.toLocaleString()}</span>
            <span className={`text-[10px] font-bold ${onlineStats.lastDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              ({onlineStats.lastDelta >= 0 ? `+${onlineStats.lastDelta}` : `${onlineStats.lastDelta}`})
            </span>
          </div>
        )}

        {/* Developer Admin Center Button (d3xcore) */}
        {isOwner && onOpenDevAdmin && (
          <button
            onClick={onOpenDevAdmin}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600/30 hover:bg-red-600/50 border border-red-500/50 text-red-200 font-extrabold text-xs shadow-lg shadow-red-500/20 transition-all cursor-pointer"
            title="Админ панель Создателя Delta Client (d3xcore)"
          >
            <span className="text-amber-300">👑</span>
            <span className="hidden sm:inline">Панель d3xcore</span>
          </button>
        )}

        {/* Active Account Pill */}
        <button
          onClick={onOpenAltManager}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-xs text-white transition-colors cursor-pointer"
          title="Сменить аккаунт / профиль"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-bold">{activeAccount.username}</span>
          <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">{activeAccount.tag}</span>
          {isOwner ? (
            <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-red-600/40 text-red-300 border border-red-500/50">
              👑 OWNER
            </span>
          ) : activeAccount.hasFullAccess ? (
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-500/30 text-purple-200 border border-purple-500/40">
              PRO
            </span>
          ) : null}
        </button>

        {/* Google / Auth Button */}
        {onOpenAuthModal && (
          <button
            onClick={onOpenAuthModal}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Войти / Привязать Google"
          >
            <Users className="w-4 h-4" />
          </button>
        )}

        {/* Cosmetics Studio Button */}
        <button
          onClick={onOpenCosmetics}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-200 font-bold text-xs shadow-lg shadow-purple-500/10 transition-all cursor-pointer"
          title="Кастомизация: Плащи, Крылья, Нимбы и Шейдеры"
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="hidden sm:inline">Плащи & Кастом</span>
        </button>
      </div>
    </header>
  );
};
