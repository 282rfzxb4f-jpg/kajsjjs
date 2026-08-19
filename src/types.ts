export type ModuleCategory = 
  | 'Combat'
  | 'Movement'
  | 'Render'
  | 'Player'
  | 'Misc'
  | 'World'
  | 'Interface';

export interface ModuleSetting {
  id: string;
  name: string;
  type: 'boolean' | 'slider' | 'select' | 'color';
  value: boolean | number | string;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
  description?: string;
}

export interface ClientModule {
  id: string;
  name: string;
  category: ModuleCategory;
  description: string;
  enabled: boolean;
  bind: string;
  color?: string;
  hasSubEditor?: boolean;
  subEditorType?: 'autobuy' | 'scoreboard' | 'custom';
  settings: ModuleSetting[];
}

export interface AutoBuyItem {
  id: string;
  name: string;
  maxPrice: number;
  icon: string;
  category: string;
  enabled: boolean;
}

export interface HUDElementConfig {
  id: string;
  name: string;
  x: number;
  y: number;
  visible: boolean;
  scale: number;
}

export interface UserAccount {
  id: string;
  username: string;
  tag: string;
  type: 'Cracked' | 'Microsoft' | 'EasyMC' | 'Developer';
  role: 'developer' | 'admin' | 'user';
  hasFullAccess: boolean;
  subscriptionPlan: 'Lifetime Developer' | 'Ultimate HWID' | 'Free Tier' | '30 Days Pro';
  badge?: 'OWNER' | 'ADMIN' | 'DEV' | 'PRO' | 'USER';
  licenseKey?: string;
  avatarSeed: string;
  lastUsed: string;
  cape?: string;
  password?: string;
  googleEmail?: string;
  isGoogleLinked?: boolean;
}

export interface LicenseKey {
  key: string;
  plan: 'Lifetime Developer' | 'Ultimate HWID' | '30 Days Pro' | '7 Days Trial';
  createdAt: string;
  expiresAt: string;
  usedBy?: string;
  status: 'active' | 'redeemed' | 'revoked';
  generatedBy: string;
  hwidBound?: string;
  note?: string;
}

export interface ClientAdminState {
  isDevUnlocked: boolean;
  activeLicenseKey: string | null;
  licenseExpires: string;
  bypassHWIDCheck: boolean;
  emergencyLockdown: boolean;
  developerFeatures: {
    godModeBypass: boolean;
    unlimitedCPS: boolean;
    packetInjectionHook: boolean;
    developerWatermark: boolean;
    forceOPCommand: boolean;
    grimVelocityZero: boolean;
    autoTotemPredict: boolean;
    fakeLagMatrix: boolean;
    targetStrafe3D: boolean;
  };
}

export interface OnlineStats {
  fakeOnline: number;
  lastDelta: number;
  realOnline: number;
  totalKeysIssued: number;
  activeSessions: number;
  serverLoadPct: number;
}

export interface ScoreboardData {
  title: string;
  serverIp: string;
  username: string;
  rank: string;
  balance: string;
  tokens: string;
  kills: number;
  deaths: number;
  timePlayed: string;
  footerText: string;
  visible: boolean;
}

export interface MinecraftServer {
  id: string;
  name: string;
  ip: string;
  online: number;
  maxOnline: number;
  ping: number;
  version: string;
  motd: string;
  icon: string;
}

export interface LauncherSettings {
  ramMb: number;
  selectedVersion: string;
  javaPath: string;
  jvmArgs: string;
  garbageCollector: string;
  resolution: string;
  fullscreen: boolean;
  bypassProfile: string;
  autoConnectServer?: string;
  language: 'ru' | 'en';
}

export interface NewsItem {
  id: string;
  title: string;
  tag: 'Release' | 'Update' | 'Bypass' | 'Event' | 'Promo' | 'Features';
  date: string;
  author: string;
  desc: string;
  content?: string;
  likes?: number;
}

export interface CosmeticItem {
  id: string;
  name: string;
  category: 'capes' | 'wings' | 'hats' | 'trails' | 'sounds' | 'shaders';
  icon: string;
  previewGradient: string;
  description: string;
  rarity: 'Owner' | 'Legendary' | 'Epic' | 'Free Pro';
  isAnimated?: boolean;
}

export interface CheatConfig {
  id: string;
  name: string;
  author: string;
  server: string;
  category: 'HvH Rage' | 'Closet Legit' | 'Anarchy' | 'PvP Tournament' | 'Universal';
  rating: number;
  downloads: number;
  description: string;
  isOfficial?: boolean;
  version: string;
  modulesCount: number;
  configCode: string;
  tags: string[];
}

export interface CheatScript {
  id: string;
  name: string;
  author: string;
  type: 'lua' | 'js';
  version: string;
  description: string;
  enabled: boolean;
  codePreview: string;
  category: 'Bypass' | 'Combat' | 'Render' | 'Automation';
}
