import React, { useState } from 'react';
import { ScoreboardData } from '../types';
import { X, Sparkles, Sliders, Check } from 'lucide-react';

interface ScoreboardEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ScoreboardData;
  onUpdate: (updated: Partial<ScoreboardData>) => void;
  themeColor: string;
}

export const ScoreboardEditorModal: React.FC<ScoreboardEditorModalProps> = ({
  isOpen,
  onClose,
  data,
  onUpdate,
  themeColor
}) => {
  const [formData, setFormData] = useState<ScoreboardData>(data);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="scoreboard-editor-modal"
        className="w-full max-w-lg rounded-3xl bg-slate-900/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col overflow-hidden text-slate-100"
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-950/50 select-none">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">Редактор Скорборда (Scoreboard HUD)</h3>
              <p className="text-xs text-slate-400">Настройка отображаемых данных и параметров сервера</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 flex flex-col gap-4 overflow-y-auto max-h-[75vh]">
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Заголовок сервера / Анархия</label>
              <input
                type="text"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                placeholder="⚡ Анархия-224"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Никнейм игрока</label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={e => setFormData({ ...formData, username: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Ранг / Привилегия</label>
                <input
                  type="text"
                  value={formData.rank}
                  onChange={e => setFormData({ ...formData, rank: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Баланс монет</label>
                <input
                  type="text"
                  value={formData.balance}
                  onChange={e => setFormData({ ...formData, balance: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Токены / Валюта</label>
                <input
                  type="text"
                  value={formData.tokens}
                  onChange={e => setFormData({ ...formData, tokens: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Убийств</label>
                <input
                  type="number"
                  value={formData.kills}
                  onChange={e => setFormData({ ...formData, kills: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Смертей</label>
                <input
                  type="number"
                  value={formData.deaths}
                  onChange={e => setFormData({ ...formData, deaths: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Наиграно</label>
                <input
                  type="text"
                  value={formData.timePlayed}
                  onChange={e => setFormData({ ...formData, timePlayed: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Нижняя плашка / Промокод</label>
              <input
                type="text"
                value={formData.footerText}
                onChange={e => setFormData({ ...formData, footerText: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                placeholder="🎁 Донат /don"
              />
            </div>
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Сохранить</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
