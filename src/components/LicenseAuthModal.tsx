import React, { useState } from 'react';
import { Key, ShieldAlert, Sparkles, Check, Crown, ExternalLink, ArrowRight, Lock } from 'lucide-react';
import { LicenseKey, UserAccount } from '../types';

interface LicenseAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRedeemKey: (key: string) => { success: boolean; message: string };
  activeAccount: UserAccount;
  onDevFastLogin: () => void;
}

export const LicenseAuthModal: React.FC<LicenseAuthModalProps> = ({
  isOpen,
  onClose,
  onRedeemKey,
  activeAccount,
  onDevFastLogin
}) => {
  const [inputKey, setInputKey] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputKey.trim()) {
      setStatusMessage({ text: 'Пожалуйста, введите лицензионный ключ!', type: 'error' });
      return;
    }

    const res = onRedeemKey(inputKey.trim());
    if (res.success) {
      setStatusMessage({ text: res.message, type: 'success' });
      setTimeout(() => {
        onClose();
        setStatusMessage(null);
      }, 1000);
    } else {
      setStatusMessage({ text: res.message, type: 'error' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-2xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900/95 border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-500/10 text-slate-100 font-sans select-none overflow-hidden">
        
        {/* Glow backdrop */}
        <div className="absolute -top-24 -left-24 w-56 h-56 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-56 h-56 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-600 p-0.5 shadow-xl shadow-purple-500/30 flex items-center justify-center">
            <div className="w-full h-full rounded-[22px] bg-slate-950 flex items-center justify-center">
              <Key className="w-8 h-8 text-purple-400 animate-pulse" />
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold mb-2">
              <Lock className="w-3.5 h-3.5" />
              <span>DELTA HWID LICENSE GUARD</span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Активация Лицензии Delta Client
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-sm mx-auto leading-relaxed">
              Без активного ключа доступ к игровому ядру и обходам заблокирован. Введите полученный ключ для разблокировки.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center justify-between">
                <span>Лицензионный ключ (Format: DELTA-XXXX-XXXX):</span>
                <span className="text-[11px] text-purple-400 font-mono">HWID Защита</span>
              </label>
              <input
                type="text"
                value={inputKey}
                onChange={e => setInputKey(e.target.value.toUpperCase())}
                placeholder="DELTA-PRO-XXXX-XXXX"
                className="w-full px-4 py-3 rounded-2xl bg-slate-950/80 border border-purple-500/40 text-sm font-mono font-bold text-purple-200 tracking-wider text-center focus:outline-none focus:border-purple-400 placeholder:text-slate-600"
              />
            </div>

            {statusMessage && (
              <div className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                statusMessage.type === 'success' 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                  : 'bg-red-500/20 text-red-300 border border-red-500/30'
              }`}>
                {statusMessage.type === 'success' ? <Check className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-sm font-black text-white shadow-xl shadow-purple-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-98 cursor-pointer"
            >
              <span>АКТИВИРОВАТЬ И НАЧАТЬ ИГРУ</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Developer Quick Unlock Option */}
          <div className="pt-4 border-t border-white/10 space-y-2">
            <button
              onClick={onDevFastLogin}
              className="w-full py-2.5 px-3 rounded-xl bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/30 text-xs font-extrabold text-purple-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Crown className="w-4 h-4 text-amber-300" />
              <span>Войти как Разработчик (d3xcore) — Авто Full Access</span>
            </button>

            <p className="text-[11px] text-slate-500 text-center font-mono">
              Аккаунт d3xcore автоматически обладает Lifetime Root правами и выпуском ключей
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
