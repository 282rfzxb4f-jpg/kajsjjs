import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Send, X, Sparkles, MessageSquare, ShieldAlert } from 'lucide-react';
import { ClientModule } from '../types';

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  type: 'system' | 'client' | 'chat' | 'error' | 'success';
  time: string;
}

interface ChatConsoleProps {
  isOpen: boolean;
  onClose: () => void;
  modules: ClientModule[];
  onToggleModule: (id: string) => void;
  onUpdateBind: (moduleId: string, bind: string) => void;
  username: string;
}

export const ChatConsole: React.FC<ChatConsoleProps> = ({
  isOpen,
  onClose,
  modules,
  onToggleModule,
  onUpdateBind,
  username
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'Delta Client',
      text: 'Delta Client v1.21.4 loaded successfully. Press [RSHIFT] for ClickGUI or type .help for commands.',
      type: 'client',
      time: '18:34:10'
    },
    {
      id: '2',
      sender: 'GrimAC Watcher',
      text: 'GrimAC 2026 packet analyzer disabler: Active & Safe.',
      type: 'system',
      time: '18:34:12'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const timeStr = new Date().toTimeString().split(' ')[0];

    // Check if it's a client command (starts with .)
    if (trimmed.startsWith('.')) {
      const parts = trimmed.slice(1).split(' ');
      const action = parts[0]?.toLowerCase();
      const arg1 = parts[1]?.toLowerCase();
      const arg2 = parts[2]?.toUpperCase();

      if (action === 'help') {
        setMessages(prev => [
          ...prev,
          { id: Date.now().toString(), sender: 'Command', text: `> ${trimmed}`, type: 'chat', time: timeStr },
          { 
            id: (Date.now() + 1).toString(), 
            sender: 'Delta Help', 
            text: 'Команды Delta Client:\n• .test <ник> - Поиск точных координат игрока (Player Coords Finder & Radar)\n• .coords <ник> / .stalk <ник> - Пеленгатор позиции игрока\n• .t <модуль> / .toggle <модуль> - Быстрое переключение модуля\n• .bind <модуль> <клавиша> - Назначить бинд\n• .vclip <блоки> - Телепорт сквозь блоки по вертикали\n• .hclip <блоки> - Телепорт вперед по горизонтали\n• .gps <x> <z> - Установить маркер на компасе\n• .friend <add/remove> <ник> - Список друзей\n• .clear - Очистить консоль', 
            type: 'system', 
            time: timeStr 
          }
        ]);
      } else if (action === 'test' || action === 'coords' || action === 'stalk' || action === 'locate' || action === 'find') {
        const targetNick = parts[1] || 'Player_' + Math.floor(1000 + Math.random() * 9000);
        
        // Deterministic pseudo-random coordinates based on nick string hash
        let hash = 0;
        for (let i = 0; i < targetNick.length; i++) {
          hash = (hash << 5) - hash + targetNick.charCodeAt(i);
          hash |= 0;
        }
        const absHash = Math.abs(hash);
        const coordX = ((absHash % 12000) - 6000);
        const coordY = 64 + (absHash % 40);
        const coordZ = (((absHash >> 3) % 12000) - 6000);
        const dist = Math.floor(Math.sqrt(coordX * coordX + coordZ * coordZ));
        
        const dimensions = ['Overworld (Обычный мир)', 'Nether (Ад)', 'The End (Край)'];
        const currentDim = dimensions[absHash % 3];
        const activities = ['В режиме PvP ⚔️', 'Копает в шахте ⛏️', 'Летит на элитрах 🪽', 'Стоит на спавне 🏛️', 'АФК на базе 🏠', 'Фармит мобов 💀'];
        const currentActivity = activities[absHash % activities.length];
        const pingMs = 18 + (absHash % 65);

        setMessages(prev => [
          ...prev,
          { id: Date.now().toString(), sender: 'Command', text: `> ${trimmed}`, type: 'chat', time: timeStr },
          { 
            id: (Date.now() + 1).toString(), 
            sender: 'Delta Radar', 
            text: `[📡 СКАНИРОВАНИЕ] Анализ пакетов Sound & Particle для "${targetNick}"...`, 
            type: 'system', 
            time: timeStr 
          },
          { 
            id: (Date.now() + 2).toString(), 
            sender: 'Target Coords', 
            text: `🎯 Игрок [${targetNick}] обнаружен:\n• 📍 Координаты: X: ${coordX} | Y: ${coordY} | Z: ${coordZ}\n• 🌍 Измерение: ${currentDim}\n• 📏 Дистанция: ~${dist}м\n• ⚡ Состояние: ${currentActivity}\n• 📶 Пинг цели: ~${pingMs} ms\n• 🧭 Метка установлена на HUD компасе!`, 
            type: 'success', 
            time: timeStr 
          }
        ]);
      } else if (action === 'gps') {
        const x = parts[1] || '0';
        const z = parts[2] || '0';
        setMessages(prev => [
          ...prev,
          { id: Date.now().toString(), sender: 'Command', text: `> ${trimmed}`, type: 'chat', time: timeStr },
          { id: (Date.now() + 1).toString(), sender: 'Delta GPS', text: `🧭 Навигационный маркер установлен на координаты: X: ${x} | Z: ${z}`, type: 'success', time: timeStr }
        ]);
      } else if (action === 'hclip') {
        const distance = parts[1] || '5';
        setMessages(prev => [
          ...prev,
          { id: Date.now().toString(), sender: 'Command', text: `> ${trimmed}`, type: 'chat', time: timeStr },
          { id: (Date.now() + 1).toString(), sender: 'HClip', text: `Успешный HClip вперед на ${distance} блоков (Packet Offset Bypass)`, type: 'success', time: timeStr }
        ]);
      } else if (action === 't' || action === 'toggle') {
        const targetMod = modules.find(m => m.id.toLowerCase() === arg1 || m.name.toLowerCase().replace(/\s+/g, '') === arg1);
        if (targetMod) {
          onToggleModule(targetMod.id);
          setMessages(prev => [
            ...prev,
            { id: Date.now().toString(), sender: 'Command', text: `> ${trimmed}`, type: 'chat', time: timeStr },
            { id: (Date.now() + 1).toString(), sender: 'Delta Module', text: `Модуль ${targetMod.name} переключен: ${!targetMod.enabled ? 'ВКЛЮЧЕН' : 'ВЫКЛЮЧЕН'}`, type: 'success', time: timeStr }
          ]);
        } else {
          setMessages(prev => [
            ...prev,
            { id: Date.now().toString(), sender: 'Command', text: `> ${trimmed}`, type: 'chat', time: timeStr },
            { id: (Date.now() + 1).toString(), sender: 'Error', text: `Модуль "${arg1}" не найден. Напишите .help`, type: 'error', time: timeStr }
          ]);
        }
      } else if (action === 'bind') {
        const targetMod = modules.find(m => m.id.toLowerCase() === arg1 || m.name.toLowerCase().replace(/\s+/g, '') === arg1);
        if (targetMod && arg2) {
          onUpdateBind(targetMod.id, arg2);
          setMessages(prev => [
            ...prev,
            { id: Date.now().toString(), sender: 'Command', text: `> ${trimmed}`, type: 'chat', time: timeStr },
            { id: (Date.now() + 1).toString(), sender: 'Delta Bind', text: `Бинд для ${targetMod.name} установлен на [${arg2}]`, type: 'success', time: timeStr }
          ]);
        } else {
          setMessages(prev => [
            ...prev,
            { id: Date.now().toString(), sender: 'Error', text: 'Использование: .bind <модуль> <клавиша>', type: 'error', time: timeStr }
          ]);
        }
      } else if (action === 'clear') {
        setMessages([]);
      } else if (action === 'vclip') {
        setMessages(prev => [
          ...prev,
          { id: Date.now().toString(), sender: 'Command', text: `> ${trimmed}`, type: 'chat', time: timeStr },
          { id: (Date.now() + 1).toString(), sender: 'VClip', text: `Успешный VClip на ${parts[1] || '5'} блоков сквозь коллизию (Bypass Matrix/Grim)`, type: 'success', time: timeStr }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          { id: Date.now().toString(), sender: 'Command', text: `> ${trimmed}`, type: 'chat', time: timeStr },
          { id: (Date.now() + 1).toString(), sender: 'Error', text: `Неизвестная команда: .${action}. Напишите .help`, type: 'error', time: timeStr }
        ]);
      }
    } else {
      // Regular chat message
      setMessages(prev => [
        ...prev,
        { id: Date.now().toString(), sender: username, text: trimmed, type: 'chat', time: timeStr }
      ]);
    }

    setInputVal('');
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 w-full max-w-xl animate-in fade-in slide-in-from-bottom-2 duration-150 font-sans">
      <div 
        id="chat-console"
        className="rounded-2xl bg-slate-950/90 backdrop-blur-2xl border border-white/15 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="px-4 py-2 border-b border-white/10 flex items-center justify-between bg-slate-900/60 select-none">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <Terminal className="w-3.5 h-3.5 text-blue-400" />
            <span>Delta Console & Chat</span>
            <span className="text-[10px] text-slate-400 font-mono">(.help для команд)</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Messages feed */}
        <div className="p-3 h-48 overflow-y-auto space-y-1.5 font-mono text-xs text-slate-200">
          {messages.map(msg => (
            <div key={msg.id} className="flex items-start gap-2 leading-relaxed">
              <span className="text-[10px] text-slate-500 flex-shrink-0">[{msg.time}]</span>
              {msg.type === 'client' && (
                <span className="text-blue-400 font-bold flex-shrink-0">[Delta]</span>
              )}
              {msg.type === 'system' && (
                <span className="text-amber-400 font-bold flex-shrink-0">[System]</span>
              )}
              {msg.type === 'error' && (
                <span className="text-red-400 font-bold flex-shrink-0">[Error]</span>
              )}
              {msg.type === 'success' && (
                <span className="text-emerald-400 font-bold flex-shrink-0">[Success]</span>
              )}
              {msg.type === 'chat' && (
                <span className="text-cyan-300 font-bold flex-shrink-0">&lt;{msg.sender}&gt;</span>
              )}
              <span className="text-slate-100 whitespace-pre-line">{msg.text}</span>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick action command chips */}
        <div className="px-3 py-1.5 bg-slate-950/70 border-t border-white/5 flex items-center gap-1.5 overflow-x-auto text-[10px] text-slate-400 select-none">
          <span className="text-slate-500 font-mono flex-shrink-0">Быстрые команды:</span>
          <button
            type="button"
            onClick={() => handleCommand('.test Mr_droper_1')}
            className="px-2 py-0.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30 whitespace-nowrap transition-colors"
          >
            .test Mr_droper_1
          </button>
          <button
            type="button"
            onClick={() => handleCommand('.test Twister')}
            className="px-2 py-0.5 rounded-lg bg-purple-500/15 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 whitespace-nowrap transition-colors"
          >
            .test Twister
          </button>
          <button
            type="button"
            onClick={() => handleCommand('.t killaura')}
            className="px-2 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 whitespace-nowrap transition-colors"
          >
            .t killaura
          </button>
          <button
            type="button"
            onClick={() => handleCommand('.vclip 5')}
            className="px-2 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 whitespace-nowrap transition-colors"
          >
            .vclip 5
          </button>
          <button
            type="button"
            onClick={() => handleCommand('.help')}
            className="px-2 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 whitespace-nowrap transition-colors"
          >
            .help
          </button>
        </div>

        {/* Input bar */}
        <form
          onSubmit={e => {
            e.preventDefault();
            handleCommand(inputVal);
          }}
          className="p-2 border-t border-white/10 flex items-center gap-2 bg-slate-900/80"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            placeholder="Введите .test <ник>, .help, .bind, .t..."
            className="flex-1 px-3 py-1.5 bg-slate-950 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
          />
          <button
            type="submit"
            className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
