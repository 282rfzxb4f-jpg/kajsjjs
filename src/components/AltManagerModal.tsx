import React, { useState } from 'react';
import { UserAccount } from '../types';
import { Users, UserPlus, Trash2, CheckCircle2, ShieldCheck, X, Sparkles, Wand2, KeyRound } from 'lucide-react';

interface AltManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  accounts: UserAccount[];
  activeAccountId: string;
  onSelectAccount: (account: UserAccount) => void;
  onAddAccount: (newAccount: UserAccount) => void;
  onDeleteAccount: (id: string) => void;
}

const RANDOM_NICKNAMES = [
  'Mr_droper_1',
  'AnarchyKing2b2t',
  'GrimBypasser_26',
  'HvH_Destroyer',
  'MatrixDisabler',
  'VulcanCracker',
  'DeltaPro_01',
  'FunTimeSniper',
  'VanishGamer',
  'CelestialKnight'
];

export const AltManagerModal: React.FC<AltManagerModalProps> = ({
  isOpen,
  onClose,
  accounts,
  activeAccountId,
  onSelectAccount,
  onAddAccount,
  onDeleteAccount
}) => {
  const [newUsername, setNewUsername] = useState('');
  const [accountType, setAccountType] = useState<'Cracked' | 'Microsoft' | 'EasyMC'>('Cracked');
  const [tag, setTag] = useState('#1337');

  if (!isOpen) return null;

  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsername.trim()) return;
    const newAcc: UserAccount = {
      id: Date.now().toString(),
      username: newUsername.trim(),
      tag: `#${Math.floor(1000 + Math.random() * 9000)}`,
      type: accountType,
      role: 'user',
      hasFullAccess: false,
      subscriptionPlan: 'Free Tier',
      avatarSeed: 'custom',
      lastUsed: 'Только что'
    };
    onAddAccount(newAcc);
    setNewUsername('');
  };

  const handleGenerateRandom = () => {
    const randomNick = RANDOM_NICKNAMES[Math.floor(Math.random() * RANDOM_NICKNAMES.length)];
    const randomSuffix = Math.floor(Math.random() * 999);
    setNewUsername(`${randomNick}_${randomSuffix}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="alt-manager-modal"
        className="w-full max-w-2xl rounded-3xl bg-slate-900/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col overflow-hidden text-slate-100"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-950/50 select-none">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">Alt Manager & Регистрация ников</h3>
              <p className="text-xs text-slate-400">Управляйте своими никнеймами и аккаунтами для обхода банов</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5 overflow-y-auto max-h-[70vh]">
          {/* Account List */}
          <div className="space-y-2.5">
            {accounts.map(acc => {
              const isActive = acc.id === activeAccountId;
              return (
                <div
                  key={acc.id}
                  onClick={() => onSelectAccount(acc)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    isActive
                      ? 'bg-emerald-950/30 border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                      : 'bg-slate-900/60 border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-base font-bold shadow-inner">
                      👤
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{acc.username}</span>
                        <span className="text-[10px] font-mono text-slate-400">{acc.tag}</span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          acc.role === 'developer'
                            ? 'bg-purple-500/30 text-purple-200 border border-purple-500/40 font-bold'
                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        }`}>
                          {acc.type}
                        </span>
                        {acc.badge === 'OWNER' || acc.role === 'developer' || acc.username.toLowerCase() === 'd3xcore' ? (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-600/40 text-red-200 border border-red-500/50 font-black flex items-center gap-1 shadow-sm">
                            👑 OWNER
                          </span>
                        ) : acc.hasFullAccess ? (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/30 text-purple-200 border border-purple-500/40 font-bold">
                            PRO
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                            {acc.subscriptionPlan}
                          </span>
                        )}
                        {acc.isGoogleLinked && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                            Google: {acc.googleEmail}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400">Активность: {acc.lastUsed}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isActive ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/30">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Активен</span>
                      </span>
                    ) : (
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          onSelectAccount(acc);
                        }}
                        className="text-xs px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
                      >
                        Выбрать
                      </button>
                    )}

                    {accounts.length > 1 && (
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          onDeleteAccount(acc.id);
                        }}
                        className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors"
                        title="Удалить"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add / Register Account Form */}
          <form onSubmit={handleAddAccount} className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-300 flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-emerald-400" />
                <span>Создать / Зарегистрировать новый ник</span>
              </h4>
              <button
                type="button"
                onClick={handleGenerateRandom}
                className="text-[11px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-semibold"
              >
                <Wand2 className="w-3 h-3" />
                <span>Сгенерировать случайный ник</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={newUsername}
                onChange={e => setNewUsername(e.target.value)}
                placeholder="Введите желаемый никнейм"
                className="flex-1 px-3.5 py-2 bg-slate-900 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-sans"
              />
              <select
                value={accountType}
                onChange={e => setAccountType(e.target.value as any)}
                className="px-3 py-2 bg-slate-900 border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="Cracked">Cracked (Пиратка)</option>
                <option value="Microsoft">Microsoft Лицензия</option>
                <option value="EasyMC">EasyMC Токен</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex-shrink-0"
              >
                Добавить
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
