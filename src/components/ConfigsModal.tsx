import React, { useState } from 'react';
import { FolderDown, Check, Sparkles, X, Download, Share2, Upload } from 'lucide-react';
import { ClientModule } from '../types';

interface ConfigPreset {
  id: string;
  name: string;
  server: string;
  description: string;
  activeModules: string[];
}

const PRESETS: ConfigPreset[] = [
  {
    id: 'hypixel',
    name: 'Hypixel Bedwars / Skywars',
    server: 'mc.hypixel.net',
    description: 'Легитные настройки с обходом Watchdog: Smooth наводка, Velocity 80%, NoSlow и ESP.',
    activeModules: ['killaura', 'velocity', 'noslow', 'esp', 'fullbright', 'nametags', 'fastplace']
  },
  {
    id: 'grimac',
    name: 'GrimAC Strict 2026 Bypass',
    server: 'Grim AntiCheat Servers',
    description: 'Настройки под новейшие проверки симуляции движений и пакетов Grim.',
    activeModules: ['velocity', 'speed', 'noslow', 'esp', 'nametags', 'autoarmor', 'blockesp']
  },
  {
    id: 'anarchy',
    name: '2b2t & Anarchy Hardcore',
    server: '2b2t.org / Anarchy',
    description: 'Максимальный набор: Fly, Scaffold, Nuker, ChestStealer, AutoTotem и Storage ESP.',
    activeModules: ['autototem', 'fly', 'scaffold', 'nuker', 'cheststealer', 'esp', 'blockesp', 'fullbright']
  },
  {
    id: 'legit',
    name: 'Legit PvP & FPS Clean',
    server: 'Любые соревновательные серверы',
    description: 'Только визуальные функции без чит-модификаций для чистого и безопасного геймплея.',
    activeModules: ['fullbright', 'nametags', 'interface_gui', 'watermark', 'arraylist']
  }
];

interface ConfigsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyConfig: (moduleIds: string[]) => void;
}

export const ConfigsModal: React.FC<ConfigsModalProps> = ({
  isOpen,
  onClose,
  onApplyConfig
}) => {
  const [activeConfigId, setActiveConfigId] = useState('grimac');
  const [copiedNotification, setCopiedNotification] = useState(false);

  if (!isOpen) return null;

  const handleApply = (cfg: ConfigPreset) => {
    setActiveConfigId(cfg.id);
    onApplyConfig(cfg.activeModules);
  };

  const handleCopyShare = () => {
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="configs-modal"
        className="w-full max-w-2xl rounded-3xl bg-slate-900/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col overflow-hidden text-slate-100"
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-950/50 select-none">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <FolderDown className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">Менеджер профилей и конфигов</h3>
              <p className="text-xs text-slate-400">Готовые пресеты для разных серверов и античитов</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4 overflow-y-auto max-h-[70vh]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PRESETS.map(preset => {
              const isSelected = activeConfigId === preset.id;
              return (
                <div
                  key={preset.id}
                  onClick={() => handleApply(preset)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-purple-950/30 border-purple-500/50 shadow-lg shadow-purple-500/10'
                      : 'bg-slate-900/60 border-white/5 hover:border-white/15'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-white">{preset.name}</span>
                      {isSelected && (
                        <span className="p-1 rounded-full bg-purple-500/20 text-purple-300">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-purple-400 font-semibold block mb-2">
                      {preset.server}
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {preset.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-mono">
                      {preset.activeModules.length} активных модулей
                    </span>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        handleApply(preset);
                      }}
                      className={`text-xs px-3 py-1 rounded-xl font-bold transition-colors ${
                        isSelected
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                      }`}
                    >
                      {isSelected ? 'Применено' : 'Загрузить'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Share2 className="w-4 h-4 text-blue-400" />
              <span>Поделиться текущим конфигом в JSON</span>
            </div>
            <button
              onClick={handleCopyShare}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              {copiedNotification ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Скопировано в буфер!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Экспорт JSON</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
