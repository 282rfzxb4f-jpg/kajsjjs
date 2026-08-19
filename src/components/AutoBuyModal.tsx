import React, { useState } from 'react';
import { AutoBuyItem } from '../types';
import { 
  ShoppingBag, 
  Plus, 
  Trash2, 
  Bell, 
  RefreshCw, 
  Zap, 
  Coins, 
  X, 
  Check, 
  Sliders,
  DollarSign
} from 'lucide-react';

interface AutoBuyModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: AutoBuyItem[];
  onToggleItem: (id: string) => void;
  onUpdatePrice: (id: string, price: number) => void;
  onAddItem: (item: AutoBuyItem) => void;
  onDeleteItem: (id: string) => void;
  themeColor: string;
}

export const AutoBuyModal: React.FC<AutoBuyModalProps> = ({
  isOpen,
  onClose,
  items,
  onToggleItem,
  onUpdatePrice,
  onAddItem,
  onDeleteItem,
  themeColor
}) => {
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState(50000);
  const [newItemCategory, setNewItemCategory] = useState('Бой');
  const [newItemIcon, setNewItemIcon] = useState('💎');
  const [searchQuery, setSearchQuery] = useState('');
  const [simulatedPurchases, setSimulatedPurchases] = useState<Array<{ id: string; name: string; price: number; time: string }>>([
    { id: '1', name: 'Тотем бессмертия', price: 42000, time: '18:32:04' },
    { id: '2', name: 'Тяжелая булава 1.21', price: 410000, time: '18:33:12' }
  ]);

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const newItem: AutoBuyItem = {
      id: 'custom_' + Date.now(),
      name: newItemName.trim(),
      maxPrice: newItemPrice,
      icon: newItemIcon || '📦',
      category: newItemCategory,
      enabled: true
    };

    onAddItem(newItem);
    setNewItemName('');
    setNewItemPrice(50000);
  };

  const filteredItems = items.filter(i => 
    i.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    i.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="autobuy-editor-modal"
        className="w-full max-w-3xl rounded-3xl bg-slate-900/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col overflow-hidden text-slate-100 max-h-[85vh]"
        style={{
          boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 50px ${themeColor}25`
        }}
      >
        {/* Header */}
        <div className="h-14 px-6 border-b border-white/10 flex items-center justify-between bg-slate-950/60 select-none">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-sm text-white">Auto Buy • Редактор аукциона</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  ⚡ FunTime / ReallyWorld Sniper
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Автоматическая покупка дешевых лотов при появлении на /ah
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {/* Top Stats Banner */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-base">
                💰
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Ваш баланс</span>
                <p className="text-sm font-bold text-white font-mono">180,000,000 $</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-base">
                ⚡
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Скорость сниппинга</span>
                <p className="text-sm font-bold text-blue-400 font-mono">25 мс (Grim 0 ping)</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-base">
                🎯
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Активных фильтров</span>
                <p className="text-sm font-bold text-purple-300 font-mono">
                  {items.filter(i => i.enabled).length} из {items.length}
                </p>
              </div>
            </div>
          </div>

          {/* Add New Item Form */}
          <form onSubmit={handleCreate} className="p-4 rounded-2xl bg-slate-950/40 border border-white/10 flex flex-col gap-3">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5 text-blue-400" />
              Добавить новый предмет в авто-скупку
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <div className="sm:col-span-2">
                <input
                  type="text"
                  placeholder="Название предмета (например, Зачарованная книга)"
                  value={newItemName}
                  onChange={e => setNewItemName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <input
                  type="number"
                  placeholder="Макс. цена ($)"
                  value={newItemPrice}
                  onChange={e => setNewItemPrice(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded-xl text-xs text-white font-mono placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Добавить</span>
              </button>
            </div>
          </form>

          {/* Filters List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Настроенные фильтры скупки
              </h4>
              <input
                type="text"
                placeholder="Поиск по списку..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="px-2.5 py-1 bg-slate-800/80 border border-white/10 rounded-lg text-xs text-white placeholder-slate-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredItems.map(item => (
                <div
                  key={item.id}
                  className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    item.enabled
                      ? 'bg-slate-800/80 border-blue-500/40 shadow-md'
                      : 'bg-slate-900/40 border-white/5 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    <div className="min-w-0">
                      <p className="font-bold text-xs text-white truncate">{item.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-slate-400">{item.category}</span>
                        <span className="text-[10px] text-blue-400 font-mono font-bold">
                          до {item.maxPrice.toLocaleString('ru-RU')} $
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Toggle Button */}
                    <button
                      onClick={() => onToggleItem(item.id)}
                      className={`w-9 h-5 rounded-full transition-colors relative p-0.5 flex items-center ${
                        item.enabled ? 'bg-blue-600' : 'bg-slate-700'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${
                          item.enabled ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>

                    {/* Delete item */}
                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="p-1 rounded-lg text-slate-400 hover:text-red-400 hover:bg-white/5 transition-colors"
                      title="Удалить фильтр"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Sniper Log */}
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <RefreshCw className="w-3 h-3 text-emerald-400 animate-spin" />
              История успешных авто-покупок
            </h4>
            <div className="rounded-xl bg-slate-950/80 border border-white/5 p-2.5 flex flex-col gap-1.5 font-mono text-[11px]">
              {simulatedPurchases.map(p => (
                <div key={p.id} className="flex items-center justify-between text-slate-300 px-2 py-1 rounded bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">[УСПЕХ]</span>
                    <span>Куплен <strong>{p.name}</strong></span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-amber-400">{p.price.toLocaleString('ru-RU')} $</span>
                    <span className="text-slate-500">{p.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="h-12 px-6 bg-slate-950/90 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 select-none">
          <span>Снайпер готов к работе • Поддержка античита GrimAC и Matrix</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-colors"
          >
            Сохранить и закрыть
          </button>
        </div>
      </div>
    </div>
  );
};
