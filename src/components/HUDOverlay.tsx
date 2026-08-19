import React, { useState, useEffect } from 'react';
import { ClientModule, HUDElementConfig, ScoreboardData, UserAccount, OnlineStats } from '../types';
import { Shield, Crosshair, Compass, Zap, Activity, ShieldCheck, Edit3, Users } from 'lucide-react';

interface HUDOverlayProps {
  modules: ClientModule[];
  hudConfigs: HUDElementConfig[];
  targetHealth: number;
  cps: number;
  fps: number;
  ping: number;
  keysPressed: { [key: string]: boolean };
  themeColor: string;
  secondaryColor: string;
  scoreboardData?: ScoreboardData;
  onOpenScoreboardEditor?: () => void;
  activeAccount?: UserAccount;
  onlineStats?: OnlineStats;
}

export const HUDOverlay: React.FC<HUDOverlayProps> = ({
  modules,
  hudConfigs,
  targetHealth,
  cps,
  fps,
  ping,
  keysPressed,
  themeColor,
  secondaryColor,
  scoreboardData,
  onOpenScoreboardEditor,
  activeAccount,
  onlineStats
}) => {
  const [timeStr, setTimeStr] = useState('18:34:16');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTimeStr(now.toTimeString().split(' ')[0]);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getConfig = (id: string) => {
    return hudConfigs.find(c => c.id === id) || { x: 0, y: 0, visible: true, scale: 1 };
  };

  const activeModules = modules
    .filter(m => m.enabled && m.category !== 'Interface')
    .sort((a, b) => b.name.length - a.name.length);

  const isScoreboardModuleEnabled = modules.find(m => m.id === 'scoreboard')?.enabled ?? true;

  const watermarkConfig = getConfig('watermark');
  const arraylistConfig = getConfig('arraylist');
  const keystrokesConfig = getConfig('keystrokes');
  const targethudConfig = getConfig('targethud');
  const armorhudConfig = getConfig('armorhud');
  const coordsConfig = getConfig('coords');
  const radarConfig = getConfig('radar');
  const scoreboardConfig = getConfig('scoreboard');

  const username = activeAccount?.username || scoreboardData?.username || 'Mr_droper_1';

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none font-sans">
      {/* 1. Watermark */}
      {watermarkConfig.visible && (
        <div
          id="hud-watermark"
          style={{
            transform: `translate(${watermarkConfig.x}px, ${watermarkConfig.y}px) scale(${watermarkConfig.scale})`,
            transformOrigin: 'top left'
          }}
          className="absolute z-20"
        >
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 shadow-2xl">
            <div
              style={{ background: `linear-gradient(135deg, ${themeColor}, ${secondaryColor})` }}
              className="w-7 h-7 rounded-lg flex items-center justify-center font-black text-white text-sm shadow-md"
            >
              Δ
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none flex-wrap">
                <span className="font-extrabold text-sm tracking-wide text-white">Delta</span>
                <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  v1.21.4
                </span>
                <span className="text-[10px] text-slate-300 font-mono ml-1 font-bold">
                  ({username})
                </span>
                {(activeAccount?.username.toLowerCase() === 'd3xcore' || activeAccount?.badge === 'OWNER' || activeAccount?.role === 'developer') ? (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-red-600/40 text-red-200 border border-red-500/50 font-black flex items-center gap-1">
                    👑 OWNER
                  </span>
                ) : activeAccount?.hasFullAccess ? (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-500/30 text-purple-200 border border-purple-500/40 font-bold">
                    PRO
                  </span>
                ) : null}
              </div>
              <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400 font-mono flex-wrap">
                <span className="text-emerald-400 font-bold">{fps} FPS</span>
                <span>•</span>
                <span className="text-blue-400 font-bold">{ping} ms</span>
                <span>•</span>
                <span>{timeStr}</span>
                {onlineStats && (
                  <>
                    <span>•</span>
                    <span className="text-slate-300 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                      {onlineStats.fakeOnline.toLocaleString()} online
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Active ArrayList (Top Right) */}
      {arraylistConfig.visible && (
        <div
          id="hud-arraylist"
          style={{
            transform: `translate(${arraylistConfig.x}px, ${arraylistConfig.y}px) scale(${arraylistConfig.scale})`,
            transformOrigin: 'top right'
          }}
          className="absolute right-4 top-4 z-20 flex flex-col items-end gap-1 text-right"
        >
          {activeModules.map((mod, idx) => {
            const hue = (idx * 28) % 360;
            return (
              <div
                key={mod.id}
                className="group flex items-center justify-end px-2.5 py-1 rounded-md bg-slate-950/85 backdrop-blur-sm border-r-4 border-y border-l border-white/5 shadow-lg transition-all"
                style={{
                  borderRightColor: `hsl(${hue}, 85%, 60%)`
                }}
              >
                <span
                  style={{ color: `hsl(${hue}, 90%, 75%)` }}
                  className="font-bold text-xs tracking-wider"
                >
                  {mod.name}
                </span>
                {mod.settings.find(s => s.type === 'select') && (
                  <span className="text-[10px] text-slate-400 font-mono ml-1.5 opacity-80">
                    [{String(mod.settings.find(s => s.type === 'select')?.value)}]
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 3. Keystrokes (WASD & Mouse) */}
      {keystrokesConfig.visible && (
        <div
          id="hud-keystrokes"
          style={{
            transform: `translate(${keystrokesConfig.x}px, ${keystrokesConfig.y}px) scale(${keystrokesConfig.scale})`,
            transformOrigin: 'top left'
          }}
          className="absolute z-20"
        >
          <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/10 shadow-xl">
            {/* W key */}
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-all border ${
                keysPressed['w'] || keysPressed['W'] || keysPressed['ц']
                  ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/50'
                  : 'bg-slate-900/90 text-slate-300 border-white/10'
              }`}
            >
              W
            </div>
            {/* A S D keys */}
            <div className="flex gap-1.5">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-all border ${
                  keysPressed['a'] || keysPressed['A'] || keysPressed['ф']
                    ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/50'
                    : 'bg-slate-900/90 text-slate-300 border-white/10'
                }`}
              >
                A
              </div>
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-all border ${
                  keysPressed['s'] || keysPressed['S'] || keysPressed['ы']
                    ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/50'
                    : 'bg-slate-900/90 text-slate-300 border-white/10'
                }`}
              >
                S
              </div>
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-all border ${
                  keysPressed['d'] || keysPressed['D'] || keysPressed['в']
                    ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/50'
                    : 'bg-slate-900/90 text-slate-300 border-white/10'
                }`}
              >
                D
              </div>
            </div>
            {/* LMB / RMB */}
            <div className="flex gap-1.5 w-full">
              <div
                className={`flex-1 h-9 rounded-lg flex flex-col items-center justify-center text-xs font-bold transition-all border ${
                  keysPressed['lmb']
                    ? 'bg-purple-600 text-white border-purple-400 shadow-lg shadow-purple-500/50'
                    : 'bg-slate-900/90 text-slate-300 border-white/10'
                }`}
              >
                <span>LMB</span>
                <span className="text-[9px] text-slate-400">{cps} CPS</span>
              </div>
              <div
                className={`flex-1 h-9 rounded-lg flex flex-col items-center justify-center text-xs font-bold transition-all border ${
                  keysPressed['rmb']
                    ? 'bg-purple-600 text-white border-purple-400 shadow-lg shadow-purple-500/50'
                    : 'bg-slate-900/90 text-slate-300 border-white/10'
                }`}
              >
                <span>RMB</span>
                <span className="text-[9px] text-slate-400">0 CPS</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Target HUD */}
      {targethudConfig.visible && (
        <div
          id="hud-targethud"
          style={{
            transform: `translate(${targethudConfig.x}px, ${targethudConfig.y}px) scale(${targethudConfig.scale})`,
            transformOrigin: 'top left'
          }}
          className="absolute z-20"
        >
          <div className="w-64 p-3 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/10 shadow-2xl">
            <div className="flex items-center gap-3">
              {/* Target Avatar Head */}
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5 shadow-md flex-shrink-0">
                <div className="w-full h-full rounded-[10px] bg-slate-900 flex items-center justify-center text-lg font-black text-white">
                  👾
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white truncate">Target_Enemy</span>
                  <span className="text-[11px] font-mono font-bold text-cyan-400">
                    {targetHealth.toFixed(1)} / 20.0 ❤
                  </span>
                </div>
                {/* Health Bar */}
                <div className="w-full h-2 rounded-full bg-slate-800 mt-1.5 overflow-hidden border border-white/5">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.max(0, (targetHealth / 20) * 100)}%`,
                      background:
                        targetHealth > 10
                          ? 'linear-gradient(90deg, #22c55e, #10b981)'
                          : targetHealth > 5
                          ? 'linear-gradient(90deg, #eab308, #f59e0b)'
                          : 'linear-gradient(90deg, #ef4444, #dc2626)'
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1 font-mono">
                  <span>Dist: 3.4m</span>
                  <span>Armor: 100%</span>
                  <span className="text-emerald-400">Winning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Armor & Equipment HUD */}
      {armorhudConfig.visible && (
        <div
          id="hud-armorhud"
          style={{
            transform: `translate(${armorhudConfig.x}px, ${armorhudConfig.y}px) scale(${armorhudConfig.scale})`,
            transformOrigin: 'top left'
          }}
          className="absolute z-20"
        >
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 shadow-lg">
            <div className="flex items-center gap-1 text-[11px] text-cyan-400 font-mono font-bold">
              <span>🗡️</span>
              <span className="text-[9px] text-slate-300">1561</span>
            </div>
            <div className="w-[1px] h-3 bg-white/10" />
            <div className="flex items-center gap-1 text-[11px] text-cyan-400 font-mono font-bold">
              <span>🪖</span>
              <span className="text-[9px] text-slate-300">363</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-cyan-400 font-mono font-bold">
              <span>🦺</span>
              <span className="text-[9px] text-slate-300">528</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-cyan-400 font-mono font-bold">
              <span>👖</span>
              <span className="text-[9px] text-slate-300">495</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-cyan-400 font-mono font-bold">
              <span>👢</span>
              <span className="text-[9px] text-slate-300">429</span>
            </div>
          </div>
        </div>
      )}

      {/* 6. Coordinates & Performance (Bottom Left) */}
      {coordsConfig.visible && (
        <div
          id="hud-coords"
          style={{
            transform: `translate(${coordsConfig.x}px, ${coordsConfig.y}px) scale(${coordsConfig.scale})`,
            transformOrigin: 'top left'
          }}
          className="absolute z-20"
        >
          <div className="flex flex-col gap-0.5 px-3 py-2 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 shadow-lg text-[11px] font-mono text-slate-300">
            <div className="flex items-center gap-2">
              <span className="text-blue-400 font-bold">XYZ:</span>
              <span>124.5 / 68.0 / -412.8</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">Biome:</span>
              <span>Plains (Overworld)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-purple-400 font-bold">Facing:</span>
              <span>North (Yaw: 182.4, Pitch: 12.1)</span>
            </div>
          </div>
        </div>
      )}

      {/* 7. 2D Radar Map */}
      {radarConfig.visible && (
        <div
          id="hud-radar"
          style={{
            transform: `translate(${radarConfig.x}px, ${radarConfig.y}px) scale(${radarConfig.scale})`,
            transformOrigin: 'top left'
          }}
          className="absolute z-20"
        >
          <div className="w-32 h-32 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/10 shadow-2xl p-2 relative flex items-center justify-center">
            {/* Center player dot */}
            <div className="w-2.5 h-2.5 rounded-full bg-blue-400 border-2 border-white shadow-md z-10" />
            {/* Radar concentric rings */}
            <div className="absolute w-24 h-24 rounded-full border border-white/10" />
            <div className="absolute w-14 h-14 rounded-full border border-white/10" />
            <div className="absolute w-full h-[1px] bg-white/10" />
            <div className="absolute h-full w-[1px] bg-white/10" />

            {/* Target enemy dot */}
            <div className="absolute top-6 left-16 w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <div className="absolute top-6 left-16 w-2 h-2 rounded-full bg-red-500 border border-white" />

            {/* Radar label */}
            <span className="absolute bottom-1 right-2 text-[9px] font-mono text-slate-500 font-bold">
              RADAR 2D
            </span>
          </div>
        </div>
      )}

      {/* 8. Server Scoreboard HUD (Independent and Movable) */}
      {scoreboardConfig.visible && isScoreboardModuleEnabled && scoreboardData && (
        <div
          id="hud-scoreboard"
          style={{
            transform: `translate(${scoreboardConfig.x}px, ${scoreboardConfig.y}px) scale(${scoreboardConfig.scale})`,
            transformOrigin: 'top right'
          }}
          className="absolute z-20 pointer-events-auto"
        >
          <div className="w-52 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl p-3 select-none font-mono text-xs text-slate-100 flex flex-col group relative">
            {onOpenScoreboardEditor && (
              <button
                onClick={onOpenScoreboardEditor}
                className="opacity-0 group-hover:opacity-100 absolute top-2 right-2 p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-opacity"
                title="Настроить скорборд"
              >
                <Edit3 className="w-3 h-3" />
              </button>
            )}

            <div className="flex items-center gap-1.5 font-bold text-amber-400 border-b border-white/10 pb-1.5 mb-1.5 text-xs">
              <span>⚡</span>
              <span className="truncate">{scoreboardData.title}</span>
            </div>

            <div className="space-y-1 text-slate-300 text-[11px] leading-snug">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Ник:</span>
                <span className="text-white font-bold truncate max-w-[100px]">{username}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Ранг:</span>
                <span className="text-emerald-400 font-bold">{scoreboardData.rank}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Монет:</span>
                <span className="text-amber-300 font-bold">{scoreboardData.balance}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Токенов:</span>
                <span className="text-cyan-400 font-bold">{scoreboardData.tokens}</span>
              </div>

              <div className="border-t border-white/5 pt-1 mt-1">
                <p className="text-[9px] text-slate-400 uppercase font-bold mb-0.5">⚔️ Статистика</p>
                <div className="flex items-center justify-between text-[10px]">
                  <span>Убийств:</span>
                  <span className="text-red-400 font-bold">{scoreboardData.kills} ⚔️</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span>Смертей:</span>
                  <span className="text-slate-400">{scoreboardData.deaths} ☠️</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span>Наиграно:</span>
                  <span className="text-blue-300">{scoreboardData.timePlayed}</span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-1 mt-1 text-center text-purple-300 font-bold text-[10px]">
                {scoreboardData.footerText}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
