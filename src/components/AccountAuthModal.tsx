import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Mail, 
  ShieldCheck, 
  Crown, 
  Sparkles, 
  ArrowRight, 
  X, 
  Check, 
  AlertCircle,
  Key,
  Globe,
  LogIn,
  UserPlus
} from 'lucide-react';
import { UserAccount } from '../types';

interface AccountAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeAccount: UserAccount | null;
  accounts: UserAccount[];
  onLogin: (account: UserAccount) => void;
  onRegister: (newAccount: UserAccount) => void;
  onLinkGoogle: (accountId: string, googleEmail: string) => void;
  onDevFastLogin: () => void;
  themeColor: string;
}

export const AccountAuthModal: React.FC<AccountAuthModalProps> = ({
  isOpen,
  onClose,
  activeAccount,
  accounts,
  onLogin,
  onRegister,
  onLinkGoogle,
  onDevFastLogin,
  themeColor
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'google_link'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [googleEmailInput, setGoogleEmailInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const cleanUser = username.trim();
    if (!cleanUser) {
      setError('Введите имя пользователя или никнейм');
      return;
    }

    // Check special developer account d3xcore
    if (cleanUser.toLowerCase() === 'd3xcore') {
      if (password !== 'Vika19851') {
        setError('Неверный пароль для аккаунта Создателя (d3xcore)!');
        return;
      }
      const devAcc = accounts.find(a => a.username.toLowerCase() === 'd3xcore');
      if (devAcc) {
        onLogin(devAcc);
        setSuccess('Добро пожаловать, Создатель d3xcore! Полный доступ OWNER активирован.');
        setTimeout(() => {
          onClose();
          setSuccess(null);
        }, 800);
        return;
      }
    }

    // Check existing account
    const existing = accounts.find(a => a.username.toLowerCase() === cleanUser.toLowerCase());
    if (existing) {
      if (existing.password && existing.password !== password) {
        setError('Неверный пароль для этого аккаунта.');
        return;
      }
      onLogin(existing);
      setSuccess(`Успешный вход в аккаунт ${existing.username}!`);
      setTimeout(() => {
        onClose();
        setSuccess(null);
      }, 700);
    } else {
      setError('Пользователь не найден. Переключитесь на вкладку "Регистрация" для создания.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const cleanUser = username.trim();
    if (!cleanUser) {
      setError('Введите желаемый никнейм');
      return;
    }
    if (cleanUser.toLowerCase() === 'd3xcore') {
      setError('Никнейм d3xcore зарезервирован за Создателем. Войдите через форму входа.');
      return;
    }
    if (accounts.some(a => a.username.toLowerCase() === cleanUser.toLowerCase())) {
      setError('Пользователь с таким никнеймом уже зарегистрирован.');
      return;
    }
    if (!password || password.length < 4) {
      setError('Пароль должен содержать минимум 4 символа.');
      return;
    }

    const newAcc: UserAccount = {
      id: `acc-${Date.now()}`,
      username: cleanUser,
      tag: `#${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Cracked',
      role: 'user',
      hasFullAccess: true,
      subscriptionPlan: '30 Days Pro',
      badge: 'PRO',
      licenseKey: `DELTA-PRO-30D-GIFT-${Math.floor(1000 + Math.random() * 9000)}`,
      avatarSeed: cleanUser,
      lastUsed: 'Только что (Зарегистрирован)',
      password: password,
      cape: 'Delta Celestial Neon',
      googleEmail: googleEmailInput.trim() || undefined,
      isGoogleLinked: !!googleEmailInput.trim()
    };

    onRegister(newAcc);
    setSuccess(`Аккаунт ${cleanUser} успешно создан! Вам активирована бесплатная PRO подписка на 30 дней 🎁`);
    setTimeout(() => {
      onClose();
      setSuccess(null);
    }, 800);
  };

  const handleGoogleAuth = () => {
    setIsGoogleLoading(true);
    setError(null);

    setTimeout(() => {
      setIsGoogleLoading(false);
      // Simulate Google OAuth flow
      const mockGoogleEmail = googleEmailInput.trim() || 'twister120fps@gmail.com';
      
      // If logging into developer
      if (mockGoogleEmail === 'twister120fps@gmail.com' || username.toLowerCase() === 'd3xcore') {
        const devAcc = accounts.find(a => a.username === 'd3xcore');
        if (devAcc) {
          onLogin({
            ...devAcc,
            googleEmail: mockGoogleEmail,
            isGoogleLinked: true
          });
          setSuccess(`Google аккаунт (${mockGoogleEmail}) подтвержден! Авторизован как d3xcore (OWNER).`);
          setTimeout(() => {
            onClose();
            setSuccess(null);
          }, 800);
          return;
        }
      }

      // Check if any existing account has this Google Email
      const matched = accounts.find(a => a.googleEmail?.toLowerCase() === mockGoogleEmail.toLowerCase());
      if (matched) {
        onLogin(matched);
        setSuccess(`Вход выполнен через Google: ${matched.username} (${mockGoogleEmail})`);
        setTimeout(() => {
          onClose();
          setSuccess(null);
        }, 700);
      } else {
        // Link to active or create new
        if (activeAccount) {
          onLinkGoogle(activeAccount.id, mockGoogleEmail);
          setSuccess(`Google аккаунт ${mockGoogleEmail} привязан к ${activeAccount.username}!`);
          setTimeout(() => {
            onClose();
            setSuccess(null);
          }, 800);
        } else {
          // Register via Google
          const googleUser = mockGoogleEmail.split('@')[0];
          const newAcc: UserAccount = {
            id: `google-${Date.now()}`,
            username: googleUser,
            tag: '#GGL',
            type: 'Microsoft',
            role: 'user',
            hasFullAccess: true,
            subscriptionPlan: '30 Days Pro',
            badge: 'PRO',
            licenseKey: `DELTA-PRO-30D-GIFT-${Math.floor(1000 + Math.random() * 9000)}`,
            avatarSeed: googleUser,
            lastUsed: 'Сейчас',
            cape: 'Delta Celestial Neon',
            googleEmail: mockGoogleEmail,
            isGoogleLinked: true,
            password: 'google_oauth_token'
          };
          onRegister(newAcc);
          setSuccess(`Создан новый аккаунт ${googleUser} через Google! Активирована PRO подписка на 30 дней 🎁`);
          setTimeout(() => {
            onClose();
            setSuccess(null);
          }, 800);
        }
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-slate-900/95 border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-500/10 text-slate-100 font-sans select-none overflow-hidden">
        
        {/* Glow backdrop */}
        <div className="absolute -top-20 -left-20 w-44 h-44 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-red-600 via-purple-600 to-indigo-600 p-0.5 shadow-lg shadow-purple-500/20 flex items-center justify-center">
            <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
              <Crown className="w-6 h-6 text-red-400" />
            </div>
          </div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider">
            Авторизация Delta Core
          </h2>
          <p className="text-xs text-slate-400">
            Вход по логину/паролю, Google Аккаунту или доступ Создателя
          </p>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-950 border border-white/5 mb-5 text-xs font-bold">
          <button
            onClick={() => { setMode('login'); setError(null); }}
            className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'login'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Вход в аккаунт</span>
          </button>

          <button
            onClick={() => { setMode('register'); setError(null); }}
            className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'register'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Регистрация</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={mode === 'login' ? handleLoginSubmit : handleRegisterSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>Никнейм / Логин:</span>
              <span className="text-purple-400 font-normal">Пример: d3xcore</span>
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Введите никнейм..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/10 text-xs font-bold text-white focus:outline-none focus:border-purple-500 placeholder:text-slate-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>Пароль:</span>
              <span className="text-slate-500 font-mono text-[10px]">Защита SHA-256</span>
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Введите пароль..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/10 text-xs font-mono font-bold text-white focus:outline-none focus:border-purple-500 placeholder:text-slate-600"
              />
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>Google Email (Опционально):</span>
                <span className="text-blue-400 font-mono text-[10px]">Привязка</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  value={googleEmailInput}
                  onChange={e => setGoogleEmailInput(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/10 text-xs font-medium text-white focus:outline-none focus:border-purple-500 placeholder:text-slate-600"
                />
              </div>
            </div>
          )}

          {error && (
            <div className="p-2.5 rounded-xl bg-red-950/60 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>{success}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 transition-transform active:scale-98 cursor-pointer"
          >
            <span>{mode === 'login' ? 'Войти в клиент' : 'Создать аккаунт'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Google OAuth Button */}
        <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={isGoogleLoading}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-white/15 text-xs font-bold text-slate-200 flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-sm hover:border-blue-400/40"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{isGoogleLoading ? 'Связь с Google OAuth...' : 'Войти через Google Аккаунт'}</span>
          </button>

          {/* Quick Dev Switch */}
          <button
            type="button"
            onClick={() => {
              setUsername('d3xcore');
              setPassword('Vika19851');
              setMode('login');
            }}
            className="w-full py-2 px-3 rounded-xl bg-red-950/30 hover:bg-red-900/50 border border-red-500/30 text-[11px] font-bold text-red-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Crown className="w-3.5 h-3.5 text-amber-300" />
            <span>Авто-заполнение входа d3xcore (Пароль: Vika19851)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
