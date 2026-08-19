import React, { useState } from 'react';
import { ClientModule, ModuleCategory, UserAccount } from '../types';
import { 
  Swords, 
  Footprints, 
  Eye, 
  User, 
  Globe, 
  Sliders, 
  Search, 
  ChevronDown, 
  ChevronRight, 
  KeyRound, 
  X, 
  Sparkles, 
  Palette,
  ExternalLink,
  Settings,
  ShieldCheck,
  Zap,
  Info,
  UserCheck
} from 'lucide-react';

interface ClickGUIProps {
  isOpen: boolean;
  onClose: () => void;
  modules: ClientModule[];
  onToggleModule: (id: string) => void;
  onUpdateSetting: (moduleId: string, settingId: string, value: any) => void;
  onUpdateBind: (moduleId: string, newBind: string) => void;
  onOpenAutoBuyEditor?: () => void;
  onOpenScoreboardEditor?: () => void;
  onOpenAltManager?: () => void;
  themeColor: string;
  secondaryColor: string;
  onSelectThemeColor?: (color: string) => void;
  fps?: number;
  ping?: number;
  activeAccount?: UserAccount;
}

const CATEGORIES: { id: ModuleCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'Combat', label: 'Combat', icon: Swords },
  { id: 'Movement', label: 'Movement', icon: Footprints },
  { id: 'Render', label: 'Render', icon: Eye },
  { id: 'Player', label: 'Player', icon: User },
  { id: 'Misc', label: 'Misc', icon: Globe }
];

const PRESET_COLORS = [
  '#f97316', // Orange
  '#eab308', // Yellow
  '#06b6d4', // Cyan
  '#ec4899', // Magenta
  '#8b5cf6', // Purple
  '#3b82f6'  // Blue (Delta default)
];

export const ClickGUI: React.FC<ClickGUIProps> = ({
  isOpen,
  onClose,
  modules,
  onToggleModule,
  onUpdateSetting,
  onUpdateBind,
  onOpenAutoBuyEditor,
  onOpenScoreboardEditor,
  onOpenAltManager,
  themeColor,
  secondaryColor,
  onSelectThemeColor,
  fps = 355,
  ping = 49,
  activeAccount
}) => {
  const [hoveredDescription, setHoveredDescription] = useState<string>(
    'Наведите курсор на любой модуль, чтобы прочесть описание и настройки обхода античитов'
  );
  const [activeSettingsModuleId, setActiveSettingsModuleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [listeningBindId, setListeningBindId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleKeyDownForBind = (e: React.KeyboardEvent, moduleId: string) => {
    e.preventDefault();
    if (e.key === 'Escape') {
      onUpdateBind(moduleId, 'None');
    } else {
      onUpdateBind(moduleId, e.key.toUpperCase());
    }
    setListeningBindId(null);
  };

  const activeSettingsModule = modules.find(m => m.id === activeSettingsModuleId);
  const username = activeAccount?.username || 'Mr_droper_1';
  const userTag = activeAccount?.tag || '#1337';

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200 select-none overflow-hidden font-sans">
      {/* 1. Top Delta Client Status Bar (Matching IMG_8778.jpeg) */}
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between px-4 py-2 rounded-2xl bg-slate-900/85 backdrop-blur-xl border border-white/10 shadow-xl text-xs text-slate-300 font-mono">
        <div className="flex items-center gap-3">
          <div 
            style={{ background: `linear-gradient(135deg, ${themeColor}, ${secondaryColor})` }}
            className="w-5 h-5 rounded-md flex items-center justify-center font-black text-white text-[11px] shadow-sm"
          >
            Δ
          </div>
          <span className="text-white font-bold flex items-center gap-1">
            👤 1 <span className="text-slate-500">|</span>
          </span>
          <span className="text-emerald-400 font-bold">{fps} FPS</span>
          <span className="text-slate-500">|</span>
          <span className="text-blue-400 font-bold">{ping} ms</span>
          <span className="text-slate-500">|</span>
          <span>18:34:16</span>
          <span className="text-slate-500">|</span>
          <span>x -6 y 82 z 91</span>
          <span className="text-slate-500">|</span>
          <span className="text-purple-400">20.0 TPS</span>
          <span className="text-slate-500">|</span>
          <span>0.00 BPS</span>
        </div>

        {/* Discord Link Banner */}
        <div className="flex items-center gap-3">
          <a
            href="https://discord.gg"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/40 text-[11px] font-sans font-semibold transition-colors"
          >
            <span>Наш дискорд сервер dd.funtime.su</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            onClick={onClose}
            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            title="Закрыть меню (Right Shift / ESC)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Center Dynamic Description Bar */}
      <div className="w-full max-w-4xl mx-auto my-2 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-xl border border-white/10 shadow-lg text-xs text-white/90 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
          <span className="truncate max-w-2xl">{hoveredDescription}</span>
        </div>
      </div>

      {/* 3. Main 5 Columns Floating Layout (Pristine 5 categories) */}
      <div className="w-full max-w-7xl mx-auto flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 overflow-x-auto py-1 items-start min-h-0">
        {CATEGORIES.map(cat => {
          const Icon = cat.icon;
          const catModules = modules.filter(m => {
            const matchesCat = m.category === cat.id;
            const matchesSearch = searchQuery.trim() === '' || 
              m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              m.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCat && matchesSearch;
          });

          return (
            <div
              key={cat.id}
              className="w-full h-[calc(100vh-190px)] rounded-2xl bg-slate-900/85 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden text-slate-100 transition-all hover:border-white/20"
              style={{
                boxShadow: `0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 20px ${themeColor}10`
              }}
            >
              {/* Column Header */}
              <div 
                className="h-11 px-4 border-b border-white/10 flex items-center justify-between bg-slate-950/60 flex-shrink-0"
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-blue-400" />
                  <span className="font-extrabold text-xs tracking-wider text-white uppercase">
                    {cat.label}
                  </span>
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-white/5">
                  {catModules.filter(m => m.enabled).length}/{catModules.length}
                </span>
              </div>

              {/* Modules List inside Column */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1.5 custom-scrollbar">
                {catModules.map(mod => {
                  const hasSettings = mod.settings.length > 0;
                  const isAutoBuy = mod.hasSubEditor && mod.subEditorType === 'autobuy';
                  const isScoreboard = mod.hasSubEditor && mod.subEditorType === 'scoreboard';

                  return (
                    <div
                      key={mod.id}
                      onMouseEnter={() => setHoveredDescription(mod.description)}
                      className={`p-2.5 rounded-xl border transition-all duration-150 flex flex-col gap-1.5 ${
                        mod.enabled
                          ? 'bg-slate-800/90 border-blue-500/50 shadow-md shadow-blue-500/10'
                          : 'bg-slate-950/40 border-white/5 hover:border-white/15 hover:bg-slate-800/40'
                      }`}
                    >
                      {/* Module Title & Controls Row */}
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold truncate ${mod.enabled ? 'text-white' : 'text-slate-300'}`}>
                          {mod.name}
                        </span>

                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          {/* Keybind Button */}
                          {listeningBindId === mod.id ? (
                            <input
                              autoFocus
                              onKeyDown={e => handleKeyDownForBind(e, mod.id)}
                              onBlur={() => setListeningBindId(null)}
                              placeholder="..."
                              className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 focus:outline-none w-12 text-center"
                            />
                          ) : (
                            <button
                              onClick={() => setListeningBindId(mod.id)}
                              title="Назначить клавишу"
                              className={`text-[9px] font-mono px-1.5 py-0.5 rounded border transition-colors ${
                                mod.bind && mod.bind !== 'None'
                                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                                  : 'bg-slate-800 text-slate-400 border-white/5 hover:text-white'
                              }`}
                            >
                              {mod.bind || '...'}
                            </button>
                          )}

                          {/* Settings button if module has settings */}
                          {hasSettings && (
                            <button
                              onClick={() => setActiveSettingsModuleId(mod.id)}
                              className={`p-1 rounded-md transition-colors ${
                                activeSettingsModuleId === mod.id
                                  ? 'bg-blue-600 text-white'
                                  : 'hover:bg-white/10 text-slate-400 hover:text-white'
                              }`}
                              title="Настройки параметров"
                            >
                              <Sliders className="w-3 h-3" />
                            </button>
                          )}

                          {/* Toggle Switch */}
                          <button
                            onClick={() => onToggleModule(mod.id)}
                            className={`w-9 h-5 rounded-full transition-colors relative p-0.5 flex items-center ${
                              mod.enabled ? 'bg-blue-600' : 'bg-slate-700/80'
                            }`}
                            style={
                              mod.enabled
                                ? { background: `linear-gradient(135deg, ${themeColor}, ${secondaryColor})` }
                                : {}
                            }
                          >
                            <div
                              className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${
                                mod.enabled ? 'translate-x-4' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Special Sub-button for Auto Buy */}
                      {isAutoBuy && (
                        <button
                          onClick={onOpenAutoBuyEditor}
                          className="w-full py-1 px-2 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/40 text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors mt-0.5"
                        >
                          <span>Редактор скупки</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}

                      {/* Special Sub-button for Scoreboard Editor */}
                      {isScoreboard && (
                        <button
                          onClick={onOpenScoreboardEditor}
                          className="w-full py-1 px-2 rounded-lg bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 border border-amber-500/40 text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors mt-0.5"
                        >
                          <span>Настроить скорборд</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Bottom Footer Bar (User Profile + Switcher + Theme Colors + Search) */}
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between px-5 py-2.5 rounded-2xl bg-slate-900/90 backdrop-blur-2xl border border-white/10 shadow-2xl text-xs text-slate-300">
        {/* Dynamic User Profile Badge with Account Switcher */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAltManager}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-white/10 text-left transition-colors group cursor-pointer"
            title="Нажмите для смены ника или регистрации аккаунта"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-white group-hover:text-emerald-300 transition-colors">
              {username}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">{userTag}</span>
            {activeAccount?.role === 'developer' && (
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-purple-500/30 text-purple-200 border border-purple-500/40 font-bold">
                👑 ROOT DEV
              </span>
            )}
            <UserCheck className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors ml-0.5" />
          </button>

          {/* 6 Theme Color Dots */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/60 border border-white/10">
            <span className="text-[10px] text-slate-400 font-semibold mr-1">Тема:</span>
            {PRESET_COLORS.map(color => (
              <button
                key={color}
                onClick={() => onSelectThemeColor && onSelectThemeColor(color)}
                style={{ backgroundColor: color }}
                className={`w-4 h-4 rounded-full transition-transform hover:scale-125 ${
                  themeColor === color ? 'ring-2 ring-white scale-110' : 'opacity-80'
                }`}
                title={`Выбрать цвет темы ${color}`}
              />
            ))}
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Поиск по модулям..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-1.5 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-all font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
            >
              ✕
            </button>
          )}
        </div>

        {/* Total Active Modules Counter */}
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span>Активно:</span>
          <span className="px-2 py-0.5 rounded-md bg-blue-600 text-white font-bold">
            {modules.filter(m => m.enabled).length}
          </span>
          <span className="text-slate-500">/ {modules.length}</span>
        </div>
      </div>

      {/* 5. Sub-Settings Popover Modal (when clicking slider icon) */}
      {activeSettingsModule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div 
            className="w-full max-w-md rounded-2xl bg-slate-900/95 border border-white/15 shadow-2xl p-5 text-slate-100 flex flex-col gap-4"
            style={{ boxShadow: `0 20px 50px rgba(0,0,0,0.8), 0 0 30px ${themeColor}30` }}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-400" />
                <h4 className="font-extrabold text-sm text-white">
                  Настройки • {activeSettingsModule.name}
                </h4>
              </div>
              <button
                onClick={() => setActiveSettingsModuleId(null)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {activeSettingsModule.description}
            </p>

            <div className="flex flex-col gap-3 max-h-72 overflow-y-auto pr-1">
              {activeSettingsModule.settings.map(setting => (
                <div key={setting.id} className="flex flex-col gap-1 p-2.5 rounded-xl bg-slate-950/50 border border-white/5">
                  {setting.type === 'slider' && (
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                        <span>{setting.name}</span>
                        <span className="font-mono text-blue-400 font-bold">
                          {setting.value}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={setting.min}
                        max={setting.max}
                        step={setting.step}
                        value={Number(setting.value)}
                        onChange={e =>
                          onUpdateSetting(
                            activeSettingsModule.id,
                            setting.id,
                            parseFloat(e.target.value)
                          )
                        }
                        className="w-full accent-blue-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
                      />
                    </div>
                  )}

                  {setting.type === 'select' && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-300">{setting.name}</span>
                      <select
                        value={String(setting.value)}
                        onChange={e =>
                          onUpdateSetting(activeSettingsModule.id, setting.id, e.target.value)
                        }
                        className="px-2.5 py-1 bg-slate-800 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                      >
                        {setting.options?.map(opt => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {setting.type === 'boolean' && (
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-xs text-slate-300">{setting.name}</span>
                      <input
                        type="checkbox"
                        checked={Boolean(setting.value)}
                        onChange={e =>
                          onUpdateSetting(activeSettingsModule.id, setting.id, e.target.checked)
                        }
                        className="w-4 h-4 rounded text-blue-600 bg-slate-800 border-white/10 focus:ring-0"
                      />
                    </label>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveSettingsModuleId(null)}
              className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              Готово
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
