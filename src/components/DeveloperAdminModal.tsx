import React, { useState } from 'react';
import { UserAccount, LicenseKey, ClientAdminState, OnlineStats } from '../types';
import { 
  ShieldCheck, 
  Key, 
  Crown, 
  Terminal, 
  Users, 
  Copy, 
  Check, 
  Plus, 
  Trash2, 
  RefreshCw, 
  Lock, 
  Unlock, 
  Flame, 
  Zap, 
  Sliders, 
  Cpu, 
  Activity, 
  Database,
  X,
  Sparkles,
  AlertTriangle,
  Send,
  Eye,
  Download,
  FileText,
  Radio,
  Server,
  Globe,
  Gauge,
  LockKeyhole,
  CheckCircle2
} from 'lucide-react';

interface DeveloperAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeAccount: UserAccount;
  accounts: UserAccount[];
  licenseKeys: LicenseKey[];
  adminState: ClientAdminState;
  onlineStats: OnlineStats;
  onGenerateKey: (plan: LicenseKey['plan'], note?: string) => LicenseKey;
  onBatchGenerateKeys: (count: number, plan: LicenseKey['plan'], note?: string) => LicenseKey[];
  onRevokeKey: (key: string) => void;
  onUpdateUserRole: (userId: string, role: 'developer' | 'admin' | 'user', plan: UserAccount['subscriptionPlan'], badge?: UserAccount['badge']) => void;
  onUpdateAdminState: (updates: Partial<ClientAdminState>) => void;
  onBroadcastMessage: (msg: string) => void;
  onSetUserFullAccess: (userId: string, fullAccess: boolean) => void;
  onSetFakeOnlineBase?: (val: number) => void;
  themeColor: string;
}

export const DeveloperAdminModal: React.FC<DeveloperAdminModalProps> = ({
  isOpen,
  onClose,
  activeAccount,
  accounts,
  licenseKeys,
  adminState,
  onlineStats,
  onGenerateKey,
  onBatchGenerateKeys,
  onRevokeKey,
  onUpdateUserRole,
  onUpdateAdminState,
  onBroadcastMessage,
  onSetUserFullAccess,
  themeColor
}) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'keys' | 'users' | 'devfeatures' | 'console'>('stats');
  const [selectedPlan, setSelectedPlan] = useState<LicenseKey['plan']>('Lifetime Developer');
  const [keyNote, setKeyNote] = useState('');
  const [batchCount, setBatchCount] = useState<number>(5);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [bulkExportSuccess, setBulkExportSuccess] = useState(false);
  const [customCommand, setCustomCommand] = useState('');
  const [serverNotice, setServerNotice] = useState('');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    '[Delta Admin Kernel] Root access granted to developer d3xcore.',
    '[HWID Guard] Master authentication token validated. Subscription: LIFETIME ROOT OWNER.',
    '[License Engine] Key generator v4.5 operational (RSA-4096 / SHA-256 Signature).',
    '[Anticheat Matrix] All packet filter layers unlocked in developer mode.',
    '[Fake Online Engine] Dynamic packet broadcast active. Display: ~5,200 online.'
  ]);

  if (!isOpen) return null;

  const handleCopyKey = (k: string) => {
    navigator.clipboard.writeText(k);
    setCopiedKey(k);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCreateSingleKey = () => {
    const created = onGenerateKey(selectedPlan, keyNote.trim() || undefined);
    setConsoleLogs(prev => [
      ...prev,
      `[KeyGen] Generated license key: ${created.key} [Plan: ${created.plan}] ${keyNote ? `(Note: ${keyNote})` : ''}`
    ]);
    setKeyNote('');
  };

  const handleCreateBatch = () => {
    const created = onBatchGenerateKeys(batchCount, selectedPlan, keyNote.trim() || `Batch x${batchCount}`);
    setConsoleLogs(prev => [
      ...prev,
      `[Batch KeyGen] Generated ${created.length} new keys for plan ${selectedPlan}.`
    ]);
    setKeyNote('');
  };

  const handleExportKeys = (format: 'txt' | 'json') => {
    let content = '';
    if (format === 'json') {
      content = JSON.stringify(licenseKeys, null, 2);
    } else {
      content = licenseKeys.map(k => `${k.key} | Plan: ${k.plan} | Status: ${k.status} | Expires: ${k.expiresAt}`).join('\n');
    }
    navigator.clipboard.writeText(content);
    setBulkExportSuccess(true);
    setTimeout(() => setBulkExportSuccess(false), 2500);
  };

  const handleRunDevCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCommand.trim()) return;
    const cmd = customCommand.trim();
    
    let resp = `[Kernel Response] Command executed successfully with Root Developer privileges.`;
    if (cmd.toLowerCase() === 'help') {
      resp = `[Available Commands] keygen, batch_gen, unban_all, dump_hwid, toggle_lockdown, set_online <num>, freeze_clients, broadcast <msg>`;
    } else if (cmd.toLowerCase().startsWith('set_online')) {
      resp = `[Online Engine] Fake online target re-calibrated.`;
    }

    setConsoleLogs(prev => [
      ...prev,
      `[root@d3xcore ~]# ${cmd}`,
      resp
    ]);
    setCustomCommand('');
  };

  const handleSendNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serverNotice.trim()) return;
    onBroadcastMessage(serverNotice.trim());
    setConsoleLogs(prev => [
      ...prev,
      `[Admin Broadcast] "${serverNotice.trim()}" dispatched to all active sessions.`
    ]);
    setServerNotice('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl h-[90vh] max-h-[840px] bg-slate-900/95 border border-red-500/40 rounded-3xl shadow-2xl shadow-red-500/10 flex flex-col overflow-hidden text-slate-100 font-sans select-none">
        
        {/* Top Header with Owner Badge */}
        <div className="px-6 py-4 bg-slate-950/95 border-b border-red-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-red-600 via-purple-600 to-indigo-600 p-0.5 shadow-lg shadow-red-500/30 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Crown className="w-6 h-6 text-red-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base font-black text-white uppercase tracking-wider">
                  Delta Core Master Admin Panel
                </h2>
                <span className="px-2.5 py-0.5 rounded-md bg-red-600/30 border border-red-500/60 text-[11px] font-black text-red-300 flex items-center gap-1 shadow-sm">
                  👑 OWNER: d3xcore
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-mono font-bold text-emerald-400">
                  LIFETIME ROOT ACCESS
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Реальная аналитика, генератор лицензионных ключей, управление клиентами и античит-байпасы
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-2 bg-slate-950/60 border-b border-white/5 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'stats'
                ? 'bg-red-600 text-white shadow-lg shadow-red-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Реальная vs Фейк Статистика</span>
          </button>

          <button
            onClick={() => setActiveTab('keys')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'keys'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Key className="w-4 h-4" />
            <span>Генератор Ключей</span>
            <span className="ml-1 text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/40 text-purple-200">
              {licenseKeys.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'users'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Пользователи & Роли</span>
            <span className="ml-1 text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/40 text-purple-200">
              {accounts.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('devfeatures')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'devfeatures'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Sliders className="w-4 h-4 text-emerald-400" />
            <span>Developer Core & Байпасы</span>
          </button>

          <button
            onClick={() => setActiveTab('console')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'console'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Terminal className="w-4 h-4 text-amber-400" />
            <span>Root Kernel Shell</span>
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* TAB: REAL VS FAKE STATS */}
          {activeTab === 'stats' && (
            <div className="space-y-6">
              {/* Fake Online Banner for Public View */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/50 via-slate-900 to-indigo-950/50 border border-blue-500/30 shadow-xl">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-extrabold uppercase tracking-wider text-blue-300">
                        Фейковый онлайн клиентов (Виден всем обычным игрокам)
                      </span>
                    </div>
                    <div className="text-3xl font-black text-white mt-1 flex items-baseline gap-2">
                      <span>{onlineStats.fakeOnline.toLocaleString()} игроков</span>
                      <span className={`text-xs font-mono font-bold ${onlineStats.lastDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        ({onlineStats.lastDelta >= 0 ? `+${onlineStats.lastDelta}` : `${onlineStats.lastDelta}`})
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Каждые несколько секунд онлайн плавно колеблется (-10 ... +30), создавая видимость огромного комьюнити Delta Client
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-white/10 font-mono text-center">
                      <div className="text-[10px] text-slate-400">Частота колебаний</div>
                      <div className="text-xs font-bold text-emerald-400">3.5 сек / ±30</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* REAL STATS (Only for d3xcore) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-wider text-red-400 flex items-center gap-2">
                    <LockKeyhole className="w-4 h-4" />
                    <span>Реальная статистика (Доступна исключительно Создателю d3xcore)</span>
                  </h3>
                  <span className="text-[11px] font-mono text-slate-500">Node: cluster-eu-master-01</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-red-500/20">
                    <span className="text-[11px] text-slate-400">Реальный онлайн:</span>
                    <div className="text-xl font-extrabold text-red-400 mt-0.5">{onlineStats.realOnline} активная сессия</div>
                    <span className="text-[10px] text-slate-500">Root: d3xcore</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10">
                    <span className="text-[11px] text-slate-400">Зарегистрировано аккаунтов:</span>
                    <div className="text-xl font-extrabold text-white mt-0.5">{accounts.length} пользователей</div>
                    <span className="text-[10px] text-slate-500">Включая Google OAuth</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10">
                    <span className="text-[11px] text-slate-400">Лицензий в базе:</span>
                    <div className="text-xl font-extrabold text-purple-300 mt-0.5">{licenseKeys.length} ключей</div>
                    <span className="text-[10px] text-emerald-400">{licenseKeys.filter(k => k.status === 'active').length} свободно</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10">
                    <span className="text-[11px] text-slate-400">Нагрузка на ядро:</span>
                    <div className="text-xl font-extrabold text-emerald-400 mt-0.5">{onlineStats.serverLoadPct}% CPU</div>
                    <span className="text-[10px] text-slate-500">RAM: 142 MB / 8 GB</span>
                  </div>
                </div>
              </div>

              {/* Emergency Lockdown Toggle */}
              <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/30 flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Экстренная блокировка клиентов (Emergency Lock)</div>
                    <div className="text-[11px] text-slate-400">Блокирует запуск лаунчера для всех пользователей, кроме аккаунта d3xcore (OWNER)</div>
                  </div>
                </div>
                <button
                  onClick={() => onUpdateAdminState({ emergencyLockdown: !adminState.emergencyLockdown })}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    adminState.emergencyLockdown
                      ? 'bg-red-600 text-white shadow-lg shadow-red-500/30'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {adminState.emergencyLockdown ? '🔴 БЛОКИРОВКА АКТИВНА' : '🟢 КЛИЕНТЫ РАЗБЛОКИРОВАНЫ'}
                </button>
              </div>
            </div>
          )}

          {/* TAB: KEYS GENERATOR */}
          {activeTab === 'keys' && (
            <div className="space-y-6">
              {/* Key Generator Controls */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 via-slate-950 to-slate-900 border border-purple-500/30 shadow-xl space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <span>Генератор лицензионных ключей Delta Client</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Ключи шифруются по протоколу RSA-4096 с авто-привязкой к HWID железа при вводе
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <select
                      value={selectedPlan}
                      onChange={e => setSelectedPlan(e.target.value as LicenseKey['plan'])}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs font-bold text-white focus:outline-none"
                    >
                      <option value="Lifetime Developer">Lifetime Developer (Фулл Доступ)</option>
                      <option value="Ultimate HWID">Ultimate HWID (Бессрочная)</option>
                      <option value="30 Days Pro">30 Days Pro (Подписка 1 месяц)</option>
                      <option value="7 Days Trial">7 Days Trial (Пробный доступ)</option>
                    </select>

                    <button
                      onClick={handleCreateSingleKey}
                      className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-black text-white flex items-center gap-1.5 shadow-lg shadow-purple-500/30 transition-transform active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Создать 1 ключ</span>
                    </button>
                  </div>
                </div>

                {/* Batch & Note */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Заметка к ключу (например: Для стримера / Розыгрыш в ТГ)..."
                      value={keyNote}
                      onChange={e => setKeyNote(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900/90 border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={batchCount}
                      onChange={e => setBatchCount(Number(e.target.value))}
                      className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-bold text-white focus:outline-none"
                    >
                      <option value={5}>Пачка: 5 шт</option>
                      <option value={10}>Пачка: 10 шт</option>
                      <option value={25}>Пачка: 25 шт</option>
                    </select>

                    <button
                      onClick={handleCreateBatch}
                      className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition-colors cursor-pointer"
                    >
                      Генерация пачки
                    </button>
                  </div>
                </div>

                {/* Export Buttons */}
                <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-white/5 text-xs">
                  <span className="text-slate-400 font-mono">Экспорт базы ключей:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleExportKeys('txt')}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Скопировать TXT список</span>
                    </button>
                    <button
                      onClick={() => handleExportKeys('json')}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Скопировать JSON</span>
                    </button>
                    {bulkExportSuccess && (
                      <span className="text-emerald-400 font-bold text-xs flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        Скопировано в буфер!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Keys List */}
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {licenseKeys.map(k => (
                  <div
                    key={k.key}
                    className="p-3.5 rounded-2xl bg-slate-950/70 border border-white/10 flex items-center justify-between flex-wrap gap-3 hover:border-purple-500/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        k.status === 'active' 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                          : k.status === 'redeemed'
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        <Key className="w-4 h-4" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono font-black text-sm text-white tracking-wide">
                            {k.key}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                            {k.plan}
                          </span>
                          {k.note && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                              🏷️ {k.note}
                            </span>
                          )}
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                            k.status === 'active' 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                              : k.status === 'redeemed'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                              : 'bg-red-500/10 text-red-400 border border-red-500/20'
                          }`}>
                            {k.status === 'active' ? '🟢 Доступен' : k.status === 'redeemed' ? `👤 Игрок: ${k.usedBy || 'Активирован'}` : '🔴 Отозван'}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono mt-1">
                          <span>Создан: {k.createdAt}</span>
                          <span>•</span>
                          <span>Истекает: {k.expiresAt}</span>
                          {k.hwidBound && (
                            <>
                              <span>•</span>
                              <span className="text-slate-500">HWID: {k.hwidBound}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopyKey(k.key)}
                        className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 border border-white/10 flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedKey === k.key ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Скопировано!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>Копировать</span>
                          </>
                        )}
                      </button>

                      {k.status !== 'revoked' && (
                        <button
                          onClick={() => onRevokeKey(k.key)}
                          className="p-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-400 border border-red-500/20 transition-colors cursor-pointer"
                          title="Отозвать ключ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: USERS & PERMISSIONS */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-purple-400" />
                    <span>Управление пользователями, паролями и правами</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Назначайте статус OWNER, меняйте тарифные планы и привязывайте Google аккаунты
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {accounts.map(acc => {
                  const isCurrentOwner = acc.username.toLowerCase() === 'd3xcore' || acc.badge === 'OWNER';
                  return (
                    <div
                      key={acc.id}
                      className={`p-4 rounded-2xl border flex items-center justify-between flex-wrap gap-4 transition-all ${
                        isCurrentOwner
                          ? 'bg-red-950/20 border-red-500/40 shadow-lg shadow-red-500/10'
                          : 'bg-slate-950/70 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-base font-black ${
                          isCurrentOwner
                            ? 'bg-gradient-to-br from-red-600 to-purple-600 text-white shadow-md'
                            : 'bg-slate-800 text-slate-300'
                        }`}>
                          {isCurrentOwner ? '👑' : '👤'}
                        </div>

                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-extrabold text-sm text-white">{acc.username}</span>
                            
                            {/* Red OWNER badge */}
                            {isCurrentOwner ? (
                              <span className="px-2.5 py-0.5 rounded-md bg-red-600/30 border border-red-500/60 text-[10px] font-black text-red-300 tracking-wider">
                                👑 OWNER
                              </span>
                            ) : (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-bold">
                                {acc.role.toUpperCase()}
                              </span>
                            )}

                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                              acc.hasFullAccess 
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold' 
                                : 'bg-slate-800 text-slate-400'
                            }`}>
                              {acc.subscriptionPlan}
                            </span>

                            {acc.isGoogleLinked && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                                G: {acc.googleEmail || 'Google'}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-3 text-xs text-slate-400 font-mono mt-1">
                            <span>Пароль: <span className="text-white font-bold">{acc.password || '—'}</span></span>
                            <span>•</span>
                            <span>Ключ: {acc.licenseKey || 'Не привязан'}</span>
                            <span>•</span>
                            <span>Вход: {acc.lastUsed}</span>
                          </div>
                        </div>
                      </div>

                      {/* User Actions */}
                      <div className="flex items-center gap-2">
                        {!isCurrentOwner && (
                          <>
                            <button
                              onClick={() => onSetUserFullAccess(acc.id, !acc.hasFullAccess)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                acc.hasFullAccess
                                  ? 'bg-amber-950/60 text-amber-300 border border-amber-500/30'
                                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                              }`}
                            >
                              {acc.hasFullAccess ? 'Забрать доступ' : '⚡ Выдать Фулл Доступ'}
                            </button>

                            <select
                              value={acc.subscriptionPlan}
                              onChange={e => onUpdateUserRole(acc.id, acc.role, e.target.value as UserAccount['subscriptionPlan'], acc.badge)}
                              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-bold text-white focus:outline-none"
                            >
                              <option value="Lifetime Developer">Lifetime Developer</option>
                              <option value="Ultimate HWID">Ultimate HWID</option>
                              <option value="30 Days Pro">30 Days Pro</option>
                              <option value="Free Tier">Free Tier</option>
                            </select>
                          </>
                        )}

                        {isCurrentOwner && (
                          <span className="px-3 py-1.5 rounded-xl bg-red-600/20 border border-red-500/40 text-xs font-black text-red-300 flex items-center gap-1.5">
                            <Crown className="w-3.5 h-3.5 text-amber-300" />
                            <span>Создатель d3xcore (Full Root)</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB: DEVELOPER FEATURES & BYPASS MATRIX */}
          {activeTab === 'devfeatures' && (
            <div className="space-y-4">
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-purple-400" />
                  <span>Эксклюзивные модули и хуки Создателя d3xcore</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Прямое управление инъекциями пакетов, байпасами GrimAC/Matrix и боевым ядром
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-950/70 border border-white/10 space-y-3">
                  <h4 className="font-extrabold text-xs text-purple-300 uppercase tracking-wider">
                    GrimAC & Matrix 2026 Байпасы
                  </h4>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 border border-white/5 cursor-pointer">
                    <div>
                      <div className="font-bold text-xs text-white">Grim Velocity (0% JumpReset)</div>
                      <div className="text-[11px] text-slate-400">Полная отмена отдачи без детектов на FunTime/HolyWorld</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={adminState.developerFeatures.grimVelocityZero}
                      onChange={e => onUpdateAdminState({
                        developerFeatures: { ...adminState.developerFeatures, grimVelocityZero: e.target.checked }
                      })}
                      className="w-4 h-4 rounded accent-red-600"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 border border-white/5 cursor-pointer">
                    <div>
                      <div className="font-bold text-xs text-white">FakeLag Matrix Desync</div>
                      <div className="text-[11px] text-slate-400">Рассинхронизация хитбоксов и задержка пакетов врага</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={adminState.developerFeatures.fakeLagMatrix}
                      onChange={e => onUpdateAdminState({
                        developerFeatures: { ...adminState.developerFeatures, fakeLagMatrix: e.target.checked }
                      })}
                      className="w-4 h-4 rounded accent-red-600"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 border border-white/5 cursor-pointer">
                    <div>
                      <div className="font-bold text-xs text-white">AutoTotem Predictor (0 ms)</div>
                      <div className="text-[11px] text-slate-400">Предикт летального урона кристаллов и свап тотема</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={adminState.developerFeatures.autoTotemPredict}
                      onChange={e => onUpdateAdminState({
                        developerFeatures: { ...adminState.developerFeatures, autoTotemPredict: e.target.checked }
                      })}
                      className="w-4 h-4 rounded accent-red-600"
                    />
                  </label>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/70 border border-white/10 space-y-3">
                  <h4 className="font-extrabold text-xs text-purple-300 uppercase tracking-wider">
                    Системные привилегии и HUD
                  </h4>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 border border-white/5 cursor-pointer">
                    <div>
                      <div className="font-bold text-xs text-white">Bypass HWID Check</div>
                      <div className="text-[11px] text-slate-400">Игнорировать проверку железа при запуске</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={adminState.bypassHWIDCheck}
                      onChange={e => onUpdateAdminState({ bypassHWIDCheck: e.target.checked })}
                      className="w-4 h-4 rounded accent-red-600"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 border border-white/5 cursor-pointer">
                    <div>
                      <div className="font-bold text-xs text-white">Снять лимит CPS (Unlimited CPS)</div>
                      <div className="text-[11px] text-slate-400">Возможность выставлять до 100 CPS в Aura</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={adminState.developerFeatures.unlimitedCPS}
                      onChange={e => onUpdateAdminState({
                        developerFeatures: { ...adminState.developerFeatures, unlimitedCPS: e.target.checked }
                      })}
                      className="w-4 h-4 rounded accent-red-600"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 border border-white/5 cursor-pointer">
                    <div>
                      <div className="font-bold text-xs text-white">Force OP Command Scanner (/op)</div>
                      <div className="text-[11px] text-slate-400">Скан прав и пакетов уязвимостей на сервере</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={adminState.developerFeatures.forceOPCommand}
                      onChange={e => onUpdateAdminState({
                        developerFeatures: { ...adminState.developerFeatures, forceOPCommand: e.target.checked }
                      })}
                      className="w-4 h-4 rounded accent-red-600"
                    />
                  </label>
                </div>
              </div>

              {/* Global Notification Broadcast */}
              <form onSubmit={handleSendNotice} className="p-4 rounded-2xl bg-slate-950/70 border border-white/10 space-y-2">
                <label className="block text-xs font-bold text-white flex items-center gap-2">
                  <Send className="w-3.5 h-3.5 text-red-400" />
                  <span>Отправить глобальное оповещение Создателя на все экраны:</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="[Delta Update] Обновлена версия 1.21.4, добавлены байпасы GrimAC и FunTime"
                    value={serverNotice}
                    onChange={e => setServerNotice(e.target.value)}
                    className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-medium text-white focus:outline-none focus:border-red-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Отправить</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB: KERNEL CONSOLE */}
          {activeTab === 'console' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-purple-400" />
                  <span>Delta Kernel Interactive Root Shell</span>
                </h3>
                <button
                  onClick={() => setConsoleLogs([])}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Очистить терминал
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-black/90 border border-red-500/20 font-mono text-xs text-emerald-400 space-y-1.5 h-72 overflow-y-auto">
                {consoleLogs.map((log, i) => (
                  <div key={i} className={log.startsWith('[root@') ? 'text-white font-bold' : ''}>
                    {log}
                  </div>
                ))}
              </div>

              <form onSubmit={handleRunDevCommand} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Введите команду (help, keygen, unban_all, set_online 5500, dump_hwid)..."
                  value={customCommand}
                  onChange={e => setCustomCommand(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-red-500"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white flex items-center gap-2 cursor-pointer"
                >
                  <Terminal className="w-4 h-4" />
                  <span>Выполнить</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
