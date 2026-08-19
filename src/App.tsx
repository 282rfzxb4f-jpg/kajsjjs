import React, { useState, useEffect, useCallback } from 'react';
import { 
  ClientModule, 
  HUDElementConfig, 
  AutoBuyItem, 
  UserAccount, 
  ScoreboardData, 
  MinecraftServer, 
  LauncherSettings,
  LicenseKey,
  ClientAdminState,
  OnlineStats
} from './types';
import { 
  INITIAL_MODULES, 
  INITIAL_HUD_ELEMENTS, 
  INITIAL_AUTOBUY_ITEMS, 
  DEFAULT_ACCOUNTS, 
  INITIAL_SCOREBOARD_DATA,
  DEFAULT_SERVERS 
} from './data/modulesData';
import { GameCanvas } from './components/GameCanvas';
import { HUDOverlay } from './components/HUDOverlay';
import { ClickGUI } from './components/ClickGUI';
import { HUDEditor } from './components/HUDEditor';
import { CosmeticsModal } from './components/CosmeticsModal';
import { TopNav } from './components/TopNav';
import { AltManagerModal } from './components/AltManagerModal';
import { ConfigsModal } from './components/ConfigsModal';
import { AutoBuyModal } from './components/AutoBuyModal';
import { ScoreboardEditorModal } from './components/ScoreboardEditorModal';
import { LauncherScreen } from './components/LauncherScreen';
import { ServerSelectorModal } from './components/ServerSelectorModal';
import { ChatConsole } from './components/ChatConsole';
import { DeveloperAdminModal } from './components/DeveloperAdminModal';
import { LicenseAuthModal } from './components/LicenseAuthModal';
import { AccountAuthModal } from './components/AccountAuthModal';
import { 
  ShieldAlert, 
  Sliders, 
  Move, 
  HelpCircle, 
  Swords, 
  Sparkles,
  Info,
  ShoppingBag,
  Home,
  MessageSquare,
  Crown,
  Key
} from 'lucide-react';

const INITIAL_LICENSE_KEYS: LicenseKey[] = [
  {
    key: 'DELTA-DEV-D3XCORE-LIFETIME-ROOT',
    plan: 'Lifetime Developer',
    createdAt: '2026-08-19',
    expiresAt: 'Бессрочно (Lifetime)',
    usedBy: 'd3xcore',
    status: 'redeemed',
    generatedBy: 'd3xcore',
    hwidBound: 'HWID-ROOT-MASTER-D3XCORE-0001'
  },
  {
    key: 'DELTA-PRO-9841-B892',
    plan: '30 Days Pro',
    createdAt: '2026-08-18',
    expiresAt: '2026-09-18',
    usedBy: 'AnarchyGod_2026',
    status: 'redeemed',
    generatedBy: 'd3xcore',
    hwidBound: 'HWID-WIN11-8892-F19A'
  },
  {
    key: 'DELTA-HWID-7721-K993',
    plan: 'Ultimate HWID',
    createdAt: '2026-08-19',
    expiresAt: 'Бессрочно (Lifetime)',
    status: 'active',
    generatedBy: 'd3xcore'
  },
  {
    key: 'DELTA-TRIAL-3329-X014',
    plan: '7 Days Trial',
    createdAt: '2026-08-19',
    expiresAt: '2026-08-26',
    status: 'active',
    generatedBy: 'd3xcore'
  }
];

export default function App() {
  // App views: 'launcher' or 'ingame'
  const [isInGame, setIsInGame] = useState(false);

  // User Accounts & Dynamic Nicknames
  const [accounts, setAccounts] = useState<UserAccount[]>(DEFAULT_ACCOUNTS);
  // Default to developer account d3xcore
  const [activeAccountId, setActiveAccountId] = useState<string>('dev-d3xcore');

  // License Keys Registry & Admin Control State
  const [licenseKeys, setLicenseKeys] = useState<LicenseKey[]>(INITIAL_LICENSE_KEYS);
  const [adminState, setAdminState] = useState<ClientAdminState>({
    isDevUnlocked: true,
    activeLicenseKey: 'DELTA-DEV-D3XCORE-LIFETIME-ROOT',
    licenseExpires: 'Бессрочно (Lifetime Root)',
    bypassHWIDCheck: true,
    developerFeatures: {
      godModeBypass: true,
      unlimitedCPS: true,
      packetInjectionHook: true,
      developerWatermark: true,
      forceOPCommand: true
    }
  });

  // Developer & License Auth Modals
  const [isDevAdminOpen, setIsDevAdminOpen] = useState(false);
  const [isLicenseAuthOpen, setIsLicenseAuthOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [broadcastNotification, setBroadcastNotification] = useState<string | null>(null);

  // Dynamic Fluctuating Online Statistics State
  const [onlineStats, setOnlineStats] = useState<OnlineStats>({
    realOnline: 6,
    fakeOnline: 5312,
    lastDelta: 24,
    lastTick: 'Только что'
  });

  // Ticker for dynamic player count fluctuation (-10 to +30)
  useEffect(() => {
    const timer = setInterval(() => {
      // Random delta between -10 and +30
      const delta = Math.floor(Math.random() * 41) - 10;
      setOnlineStats(prev => {
        const nextFake = Math.max(4600, Math.min(6800, prev.fakeOnline + delta));
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        return {
          ...prev,
          realOnline: accounts.length,
          fakeOnline: nextFake,
          lastDelta: delta,
          lastTick: timeStr
        };
      });
    }, 3800);
    return () => clearInterval(timer);
  }, [accounts.length]);

  // Key Generator helper
  const handleGenerateKey = (plan: LicenseKey['plan'], note?: string): LicenseKey => {
    const randomHex = () => Math.random().toString(36).substring(2, 6).toUpperCase();
    const prefix = plan === 'Lifetime Developer' ? 'DELTA-DEV' : plan === 'Ultimate HWID' ? 'DELTA-HWID' : plan === '30 Days Pro' ? 'DELTA-PRO' : 'DELTA-TRIAL';
    const newKeyStr = `${prefix}-${randomHex()}-${randomHex()}`;
    const expires = plan === 'Lifetime Developer' || plan === 'Ultimate HWID' ? 'Бессрочно' : plan === '30 Days Pro' ? '30 дней' : '7 дней';

    const newKey: LicenseKey = {
      key: newKeyStr,
      plan,
      createdAt: new Date().toISOString().split('T')[0],
      expiresAt: expires,
      status: 'active',
      generatedBy: 'd3xcore',
      note: note || undefined
    };

    setLicenseKeys(prev => [newKey, ...prev]);
    return newKey;
  };

  // Batch Key Generator helper
  const handleBatchGenerateKeys = (count: number, plan: LicenseKey['plan'], note?: string): LicenseKey[] => {
    const generated: LicenseKey[] = [];
    const dateStr = new Date().toISOString().split('T')[0];
    const expires = plan === 'Lifetime Developer' || plan === 'Ultimate HWID' ? 'Бессрочно' : plan === '30 Days Pro' ? '30 дней' : '7 дней';
    const prefix = plan === 'Lifetime Developer' ? 'DELTA-DEV' : plan === 'Ultimate HWID' ? 'DELTA-HWID' : plan === '30 Days Pro' ? 'DELTA-PRO' : 'DELTA-TRIAL';

    for (let i = 0; i < count; i++) {
      const randomHex1 = Math.random().toString(36).substring(2, 6).toUpperCase();
      const randomHex2 = Math.random().toString(36).substring(2, 6).toUpperCase();
      const newKey: LicenseKey = {
        key: `${prefix}-${randomHex1}-${randomHex2}`,
        plan,
        createdAt: dateStr,
        expiresAt: expires,
        status: 'active',
        generatedBy: 'd3xcore',
        note: note ? `${note} (#${i + 1})` : `Batch Gen #${i + 1}`
      };
      generated.push(newKey);
    }

    setLicenseKeys(prev => [...generated, ...prev]);
    return generated;
  };

  // Account Auth Login handler
  const handleLoginAccount = (account: UserAccount) => {
    // If account not in state, add it
    if (!accounts.some(a => a.id === account.id)) {
      setAccounts(prev => [account, ...prev]);
    } else {
      setAccounts(prev => prev.map(a => a.id === account.id ? { ...account, lastUsed: 'Только что' } : a));
    }
    setActiveAccountId(account.id);
    setScoreboardData(prev => ({ ...prev, username: account.username }));
  };

  // Account Auth Register handler
  const handleRegisterAccount = (newAccount: UserAccount) => {
    setAccounts(prev => [newAccount, ...prev]);
    setActiveAccountId(newAccount.id);
    setScoreboardData(prev => ({ ...prev, username: newAccount.username }));
  };

  // Google Account Linking handler
  const handleLinkGoogle = (accountId: string, googleEmail: string) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.id === accountId) {
        return {
          ...acc,
          googleEmail,
          isGoogleLinked: true
        };
      }
      return acc;
    }));
  };

  // Revoke key helper
  const handleRevokeKey = (key: string) => {
    setLicenseKeys(prev => prev.map(k => k.key === key ? { ...k, status: 'revoked' } : k));
  };

  // Redeem key helper
  const handleRedeemKey = (keyInput: string): { success: boolean; message: string } => {
    const found = licenseKeys.find(k => k.key.toUpperCase() === keyInput.trim().toUpperCase());
    if (!found) {
      return { success: false, message: 'Ключ не найден в базе данных Delta. Проверьте правильность ввода.' };
    }
    if (found.status === 'revoked') {
      return { success: false, message: 'Этот ключ был отозван администратором d3xcore.' };
    }

    // Mark as redeemed
    setLicenseKeys(prev => prev.map(k => k.key === found.key ? { ...k, status: 'redeemed', usedBy: activeAccount.username } : k));

    // Update active account subscription
    setAccounts(prev => prev.map(acc => {
      if (acc.id === activeAccountId) {
        return {
          ...acc,
          hasFullAccess: true,
          subscriptionPlan: found.plan as UserAccount['subscriptionPlan'],
          licenseKey: found.key
        };
      }
      return acc;
    }));

    return { success: true, message: `Лицензия "${found.plan}" успешно активирована! Полный доступ открыт.` };
  };

  // Fast switch to developer d3xcore
  const handleDevFastLogin = () => {
    const devAcc = accounts.find(a => a.id === 'dev-d3xcore') || accounts[0];
    setActiveAccountId(devAcc.id);
    setScoreboardData(prev => ({ ...prev, username: devAcc.username }));
    setIsLicenseAuthOpen(false);
  };

  // Set full access toggle from admin panel
  const handleSetUserFullAccess = (userId: string, fullAccess: boolean) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.id === userId) {
        return {
          ...acc,
          hasFullAccess: fullAccess,
          subscriptionPlan: fullAccess ? 'Lifetime Developer' : 'Free Tier'
        };
      }
      return acc;
    }));
  };

  // Update user role from admin panel
  const handleUpdateUserRole = (userId: string, role: 'developer' | 'admin' | 'user', plan: UserAccount['subscriptionPlan']) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.id === userId) {
        return {
          ...acc,
          role,
          subscriptionPlan: plan,
          hasFullAccess: role === 'developer' || role === 'admin' || plan === 'Lifetime Developer' || plan === 'Ultimate HWID' || plan === '30 Days Pro'
        };
      }
      return acc;
    }));
  };

  // Launcher Settings
  const [launcherSettings, setLauncherSettings] = useState<LauncherSettings>({
    ramMb: 8192,
    selectedVersion: '1.21.4',
    javaPath: 'C:\\Program Files\\Java\\jdk-21\\bin\\javaw.exe',
    jvmArgs: '-XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 -Xmn2G -Ddelta.bypass.grim=true',
    garbageCollector: 'G1GC',
    resolution: '1920x1080',
    fullscreen: false,
    bypassProfile: 'grim_funtime',
    language: 'ru'
  });

  // Client Modules & HUD Configuration
  const [modules, setModules] = useState<ClientModule[]>(INITIAL_MODULES);
  const [hudConfigs, setHudConfigs] = useState<HUDElementConfig[]>(INITIAL_HUD_ELEMENTS);
  const [autoBuyItems, setAutoBuyItems] = useState<AutoBuyItem[]>(INITIAL_AUTOBUY_ITEMS);
  const [scoreboardData, setScoreboardData] = useState<ScoreboardData>(INITIAL_SCOREBOARD_DATA);
  const [selectedThemeColor, setSelectedThemeColor] = useState<string>('#3b82f6');

  // Active Server (for multiplayer simulation)
  const [currentServer, setCurrentServer] = useState<MinecraftServer>(DEFAULT_SERVERS[0]);

  // Modals & Sub-Views
  const [isClickGUIOpen, setIsClickGUIOpen] = useState(false);
  const [isHUDEditorOpen, setIsHUDEditorOpen] = useState(false);
  const [isCosmeticsOpen, setIsCosmeticsOpen] = useState(false);
  const [isAltManagerOpen, setIsAltManagerOpen] = useState(false);
  const [isConfigsOpen, setIsConfigsOpen] = useState(false);
  const [isAutoBuyOpen, setIsAutoBuyOpen] = useState(false);
  const [isScoreboardEditorOpen, setIsScoreboardEditorOpen] = useState(false);
  const [isServerSelectorOpen, setIsServerSelectorOpen] = useState(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);

  // In-Game Simulation State
  const [isNight, setIsNight] = useState(false);
  const [targetHealth, setTargetHealth] = useState(18.5);
  const [cps, setCps] = useState(0);
  const [fps, setFps] = useState(355);
  const [ping, setPing] = useState(49);
  const [keysPressed, setKeysPressed] = useState<{ [key: string]: boolean }>({});
  const [attackClicks, setAttackClicks] = useState<number[]>([]);

  // Theme Colors
  const themeColor = selectedThemeColor;
  const secondaryColor = '#8B5CF6';

  // Active User Account
  const activeAccount = accounts.find(a => a.id === activeAccountId) || accounts[0];

  // Module state checks for 3D Game Canvas
  const espEnabled = modules.find(m => m.id === 'entityesp')?.enabled ?? true;
  const tracersEnabled = modules.find(m => m.id === 'pointers')?.enabled ?? false;
  const fullbrightEnabled = modules.find(m => m.id === 'fullbright')?.enabled ?? true;
  const chinaHatEnabled = modules.find(m => m.id === 'chinahat')?.enabled ?? true;
  const predictionsEnabled = modules.find(m => m.id === 'predictions')?.enabled ?? true;
  const soundEspEnabled = modules.find(m => m.id === 'soundesp')?.enabled ?? false;
  const hitboxesExpanded = modules.find(m => m.id === 'hitboxes')?.enabled ?? false;

  // Toggle module handler
  const handleToggleModule = (id: string) => {
    setModules(prev =>
      prev.map(m => (m.id === id ? { ...m, enabled: !m.enabled } : m))
    );
  };

  // Update specific module setting
  const handleUpdateSetting = (moduleId: string, settingId: string, value: any) => {
    setModules(prev =>
      prev.map(m => {
        if (m.id !== moduleId) return m;
        return {
          ...m,
          settings: m.settings.map(s => (s.id === settingId ? { ...s, value } : s))
        };
      })
    );
  };

  // Update keybind
  const handleUpdateBind = (moduleId: string, newBind: string) => {
    setModules(prev =>
      prev.map(m => (m.id === moduleId ? { ...m, bind: newBind } : m))
    );
  };

  // Apply Config preset
  const handleApplyConfig = (activeIds: string[]) => {
    setModules(prev =>
      prev.map(m => ({
        ...m,
        enabled: activeIds.includes(m.id) || (m.category === 'Render' && m.id === 'interface_theme')
      }))
    );
  };

  // Attack simulator
  const handleAttack = useCallback(() => {
    const now = Date.now();
    setAttackClicks(prev => [...prev.filter(t => now - t < 1000), now]);
    setKeysPressed(prev => ({ ...prev, lmb: true }));
    setTimeout(() => {
      setKeysPressed(prev => ({ ...prev, lmb: false }));
    }, 120);

    setTargetHealth(prev => {
      const nextHp = prev - (Math.random() * 2.5 + 1.2);
      return nextHp <= 0 ? 20 : Math.max(0.5, Number(nextHp.toFixed(1)));
    });
  }, []);

  // Track CPS and randomize FPS / ping slightly for realistic feel
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const recent = attackClicks.filter(t => now - t < 1000);
      setCps(recent.length);
      setFps(345 + Math.floor(Math.random() * 20));
      setPing(currentServer.ping + Math.floor(Math.random() * 6 - 3));
    }, 200);
    return () => clearInterval(interval);
  }, [attackClicks, currentServer.ping]);

  // Global Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['input', 'textarea', 'select'].includes((e.target as HTMLElement)?.tagName?.toLowerCase())) {
        return;
      }

      setKeysPressed(prev => ({ ...prev, [e.key]: true, [e.code]: true }));

      // Right Shift / Insert / RShift toggles ClickGUI (exact interface from screenshot)
      if (
        e.code === 'ShiftRight' || 
        (e.shiftKey && e.location === 2) || 
        e.key === 'Insert' || 
        e.code === 'Insert'
      ) {
        e.preventDefault();
        setIsInGame(true);
        setIsClickGUIOpen(prev => !prev);
        return;
      }

      // Period (.) or Slash (/) or T toggles Chat Console
      if (e.key === '.' || e.key === 't' || e.key === 'T') {
        if (!isClickGUIOpen && !isAltManagerOpen && !isCosmeticsOpen) {
          e.preventDefault();
          setIsConsoleOpen(prev => !prev);
          return;
        }
      }

      // Escape closes open modals or returns
      if (e.key === 'Escape') {
        if (isConsoleOpen) {
          setIsConsoleOpen(false);
          return;
        }
        if (isAutoBuyOpen) {
          setIsAutoBuyOpen(false);
          return;
        }
        if (isScoreboardEditorOpen) {
          setIsScoreboardEditorOpen(false);
          return;
        }
        if (isServerSelectorOpen) {
          setIsServerSelectorOpen(false);
          return;
        }
        if (isClickGUIOpen) {
          setIsClickGUIOpen(false);
          return;
        }
        if (isHUDEditorOpen) {
          setIsHUDEditorOpen(false);
          return;
        }
        if (isCosmeticsOpen) {
          setIsCosmeticsOpen(false);
          return;
        }
        if (isAltManagerOpen) {
          setIsAltManagerOpen(false);
          return;
        }
        if (isConfigsOpen) {
          setIsConfigsOpen(false);
          return;
        }
        return;
      }

      // Check module binds
      modules.forEach(mod => {
        if (mod.bind && mod.bind !== 'None') {
          if (e.key.toUpperCase() === mod.bind.toUpperCase() || e.code.toUpperCase() === `KEY${mod.bind.toUpperCase()}`) {
            handleToggleModule(mod.id);
          }
        }
      });
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeysPressed(prev => ({ ...prev, [e.key]: false, [e.code]: false }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [
    modules, 
    isClickGUIOpen, 
    isHUDEditorOpen, 
    isCosmeticsOpen, 
    isAltManagerOpen, 
    isConfigsOpen, 
    isAutoBuyOpen,
    isScoreboardEditorOpen,
    isServerSelectorOpen,
    isConsoleOpen
  ]);

  // Server selection handler
  const handleSelectServer = (server: MinecraftServer) => {
    setCurrentServer(server);
    setScoreboardData(prev => ({
      ...prev,
      title: `⚡ ${server.name}`,
      serverIp: server.ip
    }));
    setIsServerSelectorOpen(false);
    setIsInGame(true);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans select-none">
      {/* 1. Launcher Screen (Shown when not in active game) */}
      {!isInGame ? (
        <LauncherScreen
          activeAccount={activeAccount}
          launcherSettings={launcherSettings}
          onUpdateLauncherSettings={(updates) => setLauncherSettings(prev => ({ ...prev, ...updates }))}
          onStartSingleplayer={() => {
            if (adminState.emergencyLockdown && activeAccount.role !== 'developer' && activeAccount.username.toLowerCase() !== 'd3xcore') {
              setBroadcastNotification('🚨 ВНИМАНИЕ: Администратор d3xcore включил Emergency Lockdown! Запуск заблокирован.');
              setTimeout(() => setBroadcastNotification(null), 5000);
              return;
            }
            setIsInGame(true);
          }}
          onStartMultiplayer={(server) => {
            if (adminState.emergencyLockdown && activeAccount.role !== 'developer' && activeAccount.username.toLowerCase() !== 'd3xcore') {
              setBroadcastNotification('🚨 ВНИМАНИЕ: Администратор d3xcore включил Emergency Lockdown! Запуск заблокирован.');
              setTimeout(() => setBroadcastNotification(null), 5000);
              return;
            }
            handleSelectServer(server);
          }}
          onOpenAltManager={() => setIsAltManagerOpen(true)}
          onOpenClickGUI={() => {
            setIsInGame(true);
            setIsClickGUIOpen(true);
          }}
          onOpenCosmetics={() => setIsCosmeticsOpen(true)}
          onOpenServerSelector={() => setIsServerSelectorOpen(true)}
          onOpenDevAdmin={() => setIsDevAdminOpen(true)}
          onOpenKeyAuth={() => setIsLicenseAuthOpen(true)}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
          onlineStats={onlineStats}
          themeColor={themeColor}
          secondaryColor={secondaryColor}
        />
      ) : (
        /* 2. Live In-Game Arena & Simulation */
        <>
          {/* Top Navigation & Quick Controls */}
          <TopNav
            onOpenClickGUI={() => setIsClickGUIOpen(true)}
            onOpenHUDEditor={() => setIsHUDEditorOpen(true)}
            onOpenCosmetics={() => setIsCosmeticsOpen(true)}
            onOpenAltManager={() => setIsAltManagerOpen(true)}
            onOpenConfigs={() => setIsConfigsOpen(true)}
            onOpenMultiplayer={() => setIsServerSelectorOpen(true)}
            onOpenConsole={() => setIsConsoleOpen(true)}
            onOpenDevAdmin={() => setIsDevAdminOpen(true)}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            onReturnToLauncher={() => setIsInGame(false)}
            isNight={isNight}
            onToggleDayNight={() => setIsNight(!isNight)}
            onAttack={handleAttack}
            activeModulesCount={modules.filter(m => m.enabled).length}
            themeColor={themeColor}
            secondaryColor={secondaryColor}
            activeAccount={activeAccount}
            onlineStats={onlineStats}
          />

          {/* Interactive 3D Minecraft Scene Canvas */}
          <GameCanvas
            isNight={isNight}
            espEnabled={espEnabled}
            tracersEnabled={tracersEnabled}
            fullbrightEnabled={fullbrightEnabled}
            chinaHatEnabled={chinaHatEnabled}
            predictionsEnabled={predictionsEnabled}
            soundEspEnabled={soundEspEnabled}
            hitboxesExpanded={hitboxesExpanded}
            onAttack={handleAttack}
            targetHealth={targetHealth}
          />

          {/* In-Game HUD Elements Overlay */}
          <HUDOverlay
            modules={modules}
            hudConfigs={hudConfigs}
            targetHealth={targetHealth}
            cps={cps}
            fps={fps}
            ping={ping}
            keysPressed={keysPressed}
            themeColor={themeColor}
            secondaryColor={secondaryColor}
            scoreboardData={scoreboardData}
            onOpenScoreboardEditor={() => setIsScoreboardEditorOpen(true)}
            activeAccount={activeAccount}
            onlineStats={onlineStats}
          />

          {/* Bottom Floating Helper Bar when ClickGUI is closed */}
          {!isClickGUIOpen && !isHUDEditorOpen && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/10 shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-300">
              <button
                onClick={() => setIsClickGUIOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-colors"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Открыть ClickGUI [RSHIFT]</span>
              </button>

              <button
                onClick={() => setIsConsoleOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 font-bold text-xs transition-colors"
                title="Открыть консоль и чат [ . ]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                <span>Консоль [ . ]</span>
              </button>

              <button
                onClick={() => setIsAutoBuyOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 font-bold text-xs transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
                <span>Auto Buy</span>
              </button>

              <button
                onClick={() => setIsInGame(false)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/10 text-xs transition-colors"
              >
                <Home className="w-3.5 h-3.5 text-blue-400" />
                <span>Меню</span>
              </button>
            </div>
          )}
        </>
      )}

      {/* 3. ClickGUI Window Modal (5 Columns Multi-Panel layout matching screenshot) */}
      <ClickGUI
        isOpen={isClickGUIOpen}
        onClose={() => setIsClickGUIOpen(false)}
        modules={modules}
        onToggleModule={handleToggleModule}
        onUpdateSetting={handleUpdateSetting}
        onUpdateBind={handleUpdateBind}
        onOpenAutoBuyEditor={() => setIsAutoBuyOpen(true)}
        onOpenScoreboardEditor={() => setIsScoreboardEditorOpen(true)}
        onOpenAltManager={() => setIsAltManagerOpen(true)}
        themeColor={themeColor}
        secondaryColor={secondaryColor}
        onSelectThemeColor={(color) => setSelectedThemeColor(color)}
        fps={fps}
        ping={ping}
        activeAccount={activeAccount}
      />

      {/* 4. AutoBuy Sniper Modal */}
      <AutoBuyModal
        isOpen={isAutoBuyOpen}
        onClose={() => setIsAutoBuyOpen(false)}
        items={autoBuyItems}
        onToggleItem={(id) => {
          setAutoBuyItems(prev => prev.map(item => item.id === id ? { ...item, enabled: !item.enabled } : item));
        }}
        onUpdatePrice={(id, price) => {
          setAutoBuyItems(prev => prev.map(item => item.id === id ? { ...item, maxPrice: price } : item));
        }}
        onAddItem={(item) => setAutoBuyItems(prev => [...prev, item])}
        onDeleteItem={(id) => setAutoBuyItems(prev => prev.filter(i => i.id !== id))}
        themeColor={themeColor}
      />

      {/* 5. Scoreboard Customizer Modal */}
      <ScoreboardEditorModal
        isOpen={isScoreboardEditorOpen}
        onClose={() => setIsScoreboardEditorOpen(false)}
        data={scoreboardData}
        onUpdate={(updated) => setScoreboardData(prev => ({ ...prev, ...updated }))}
        themeColor={themeColor}
      />

      {/* 6. Server List Selector Modal (Multiplayer) */}
      <ServerSelectorModal
        isOpen={isServerSelectorOpen}
        onClose={() => setIsServerSelectorOpen(false)}
        onSelectServer={handleSelectServer}
        themeColor={themeColor}
      />

      {/* 7. Chat Console Overlay [ . ] */}
      <ChatConsole
        isOpen={isConsoleOpen}
        onClose={() => setIsConsoleOpen(false)}
        modules={modules}
        onToggleModule={handleToggleModule}
        onUpdateBind={handleUpdateBind}
        username={activeAccount.username}
      />

      {/* 8. HUD Drag & Drop Editor */}
      <HUDEditor
        isOpen={isHUDEditorOpen}
        onClose={() => setIsHUDEditorOpen(false)}
        configs={hudConfigs}
        onUpdateConfig={(id, updates) => {
          setHudConfigs(prev =>
            prev.map(c => (c.id === id ? { ...c, ...updates } : c))
          );
        }}
        onResetConfigs={() => setHudConfigs(INITIAL_HUD_ELEMENTS)}
      />

      {/* 9. Cosmetics, Capes, Wings & Custom Shaders Studio */}
      <CosmeticsModal
        isOpen={isCosmeticsOpen}
        onClose={() => setIsCosmeticsOpen(false)}
        activeAccount={activeAccount}
        onSelectCape={(capeName) => {
          setAccounts(prev => prev.map(a => a.id === activeAccountId ? { ...a, cape: capeName } : a));
        }}
        themeColor={themeColor}
      />

      {/* 10. Alt Manager & Nick Registration Modal */}
      <AltManagerModal
        isOpen={isAltManagerOpen}
        onClose={() => setIsAltManagerOpen(false)}
        accounts={accounts}
        activeAccountId={activeAccountId}
        onSelectAccount={(acc) => {
          setActiveAccountId(acc.id);
          setScoreboardData(prev => ({ ...prev, username: acc.username }));
        }}
        onAddAccount={(newAcc) => {
          setAccounts(prev => [...prev, newAcc]);
          setActiveAccountId(newAcc.id);
          setScoreboardData(prev => ({ ...prev, username: newAcc.username }));
        }}
        onDeleteAccount={(id) => {
          setAccounts(prev => prev.filter(a => a.id !== id));
          if (activeAccountId === id && accounts.length > 1) {
            const nextAcc = accounts.find(a => a.id !== id);
            if (nextAcc) {
              setActiveAccountId(nextAcc.id);
              setScoreboardData(prev => ({ ...prev, username: nextAcc.username }));
            }
          }
        }}
      />

      {/* 11. Configs Modal */}
      <ConfigsModal
        isOpen={isConfigsOpen}
        onClose={() => setIsConfigsOpen(false)}
        onApplyConfig={handleApplyConfig}
      />

      {/* 12. Developer Root Admin Modal (d3xcore) */}
      <DeveloperAdminModal
        isOpen={isDevAdminOpen}
        onClose={() => setIsDevAdminOpen(false)}
        activeAccount={activeAccount}
        accounts={accounts}
        licenseKeys={licenseKeys}
        adminState={adminState}
        onlineStats={onlineStats}
        onGenerateKey={handleGenerateKey}
        onBatchGenerateKeys={handleBatchGenerateKeys}
        onRevokeKey={handleRevokeKey}
        onUpdateAdminState={(updates) => setAdminState(prev => ({ ...prev, ...updates }))}
        onSetUserFullAccess={handleSetUserFullAccess}
        onUpdateUserRole={handleUpdateUserRole}
        onBroadcastMessage={(msg) => {
          setBroadcastNotification(msg);
          setTimeout(() => setBroadcastNotification(null), 6000);
        }}
        themeColor={themeColor}
      />

      {/* 13. License Key Authentication Modal */}
      <LicenseAuthModal
        isOpen={isLicenseAuthOpen}
        onClose={() => setIsLicenseAuthOpen(false)}
        activeAccount={activeAccount}
        onRedeemKey={handleRedeemKey}
        onDevFastLogin={handleDevFastLogin}
        onSwitchToDev={() => {
          handleDevFastLogin();
          setIsDevAdminOpen(true);
        }}
      />

      {/* 14. Account Authentication & Google Link Modal */}
      <AccountAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        activeAccount={activeAccount}
        accounts={accounts}
        onLogin={handleLoginAccount}
        onRegister={handleRegisterAccount}
        onLinkGoogle={handleLinkGoogle}
        onDevFastLogin={handleDevFastLogin}
        themeColor={themeColor}
      />

      {/* Broadcast Banner across screen if active */}
      {broadcastNotification && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-purple-900/90 border border-purple-400/50 shadow-2xl text-white animate-in slide-in-from-top-4 duration-300">
          <Crown className="w-5 h-5 text-amber-300 animate-bounce" />
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-purple-300 uppercase tracking-wider font-bold">Оповещение разработчика d3xcore</span>
            <span className="text-xs font-bold">{broadcastNotification}</span>
          </div>
        </div>
      )}
    </div>
  );
}
