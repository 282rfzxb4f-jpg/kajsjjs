import React, { useState } from 'react';
import { MinecraftServer } from '../types';
import { DEFAULT_SERVERS } from '../data/modulesData';
import { Server, X, Globe, Signal, Users, Play, Plus, Trash2 } from 'lucide-react';

interface ServerSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectServer: (server: MinecraftServer) => void;
  themeColor: string;
}

export const ServerSelectorModal: React.FC<ServerSelectorModalProps> = ({
  isOpen,
  onClose,
  onSelectServer,
  themeColor
}) => {
  const [servers, setServers] = useState<MinecraftServer[]>(DEFAULT_SERVERS);
  const [selectedServerId, setSelectedServerId] = useState<string>(DEFAULT_SERVERS[0].id);
  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customIp, setCustomIp] = useState('');

  if (!isOpen) return null;

  const handleAddServer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !customIp.trim()) return;
    const newServer: MinecraftServer = {
      id: Date.now().toString(),
      name: customName.trim(),
      ip: customIp.trim(),
      online: Math.floor(Math.random() * 2000 + 500),
      maxOnline: 5000,
      ping: Math.floor(Math.random() * 40 + 20),
      version: '1.16.5 - 1.21.4',
      motd: `§a${customName} §f| §7Custom Anarchy Server`,
      icon: '🌐'
    };
    setServers([...servers, newServer]);
    setSelectedServerId(newServer.id);
    setCustomName('');
    setCustomIp('');
    setIsAddingCustom(false);
  };

  const selectedServer = servers.find(s => s.id === selectedServerId) || servers[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="server-selector-modal"
        className="w-full max-w-2xl rounded-3xl bg-slate-900/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col overflow-hidden text-slate-100"
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-950/50 select-none">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">Сеть серверов (Minecraft Multiplayer)</h3>
              <p className="text-xs text-slate-400">Выберите сервер для входа в симуляцию с обходом GrimAC / Matrix</p>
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
          {/* Servers list */}
          <div className="space-y-2.5">
            {servers.map(server => {
              const isSelected = server.id === selectedServerId;
              return (
                <div
                  key={server.id}
                  onClick={() => setSelectedServerId(server.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    isSelected
                      ? 'bg-blue-950/40 border-blue-500/60 shadow-lg shadow-blue-500/10'
                      : 'bg-slate-950/40 border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 flex items-center justify-center text-xl shadow-inner">
                      {server.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{server.name}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-white/5">
                          {server.ip}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 font-mono">{server.motd.replace(/§[0-9a-fk-or]/g, '')}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0 text-right">
                    <div className="flex flex-col items-end text-xs font-mono">
                      <span className="text-emerald-400 flex items-center gap-1 font-bold">
                        <Users className="w-3 h-3" />
                        {server.online.toLocaleString()} / {server.maxOnline.toLocaleString()}
                      </span>
                      <span className="text-slate-500 text-[11px] flex items-center gap-1">
                        <Signal className="w-3 h-3 text-emerald-400" />
                        {server.ping} ms
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectServer(server);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Войти</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add custom server */}
          {isAddingCustom ? (
            <form onSubmit={handleAddServer} className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 flex flex-col gap-3">
              <h4 className="text-xs font-bold text-slate-300">Добавить свой сервер</h4>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={customName}
                  onChange={e => setCustomName(e.target.value)}
                  placeholder="Название сервера"
                  className="flex-1 px-3.5 py-2 bg-slate-900 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  value={customIp}
                  onChange={e => setCustomIp(e.target.value)}
                  placeholder="IP адрес (mc.myserver.net)"
                  className="flex-1 px-3.5 py-2 bg-slate-900 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingCustom(false)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs text-slate-300"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-md"
                >
                  Сохранить
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setIsAddingCustom(true)}
              className="w-full py-2.5 rounded-2xl bg-slate-900/60 hover:bg-slate-850 border border-dashed border-white/15 text-xs text-slate-300 font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4 text-blue-400" />
              <span>Добавить кастомный сервер / IP</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
