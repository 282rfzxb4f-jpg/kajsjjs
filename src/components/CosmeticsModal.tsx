import React, { useState } from 'react';
import { UserAccount } from '../types';
import { 
  Sparkles, 
  X, 
  Crown, 
  Check, 
  Eye, 
  Layers, 
  Flame, 
  Feather, 
  Shirt, 
  Palette, 
  Volume2, 
  Sliders, 
  Star,
  Zap,
  Activity,
  Heart
} from 'lucide-react';

export interface CosmeticCape {
  id: string;
  name: string;
  category: 'capes' | 'wings' | 'hats' | 'trails' | 'sounds' | 'shaders';
  icon: string;
  previewGradient: string;
  description: string;
  rarity: 'Owner' | 'Legendary' | 'Epic' | 'Free Pro';
  isAnimated?: boolean;
}

export const COSMETIC_ITEMS: CosmeticCape[] = [
  // Capes
  {
    id: 'cape_delta_owner',
    name: 'Delta Royal Crown Cape',
    category: 'capes',
    icon: '👑',
    previewGradient: 'from-red-600 via-amber-500 to-purple-600',
    description: 'Эксклюзивный плащ создателя d3xcore с золотой короной и динамическим переливом.',
    rarity: 'Owner',
    isAnimated: true
  },
  {
    id: 'cape_delta_celestial',
    name: 'Delta Celestial Neon',
    category: 'capes',
    icon: '🌌',
    previewGradient: 'from-blue-600 via-indigo-600 to-purple-600',
    description: 'Фирменный темный плащ Delta с неоновым символом греческой Дельты (Δ).',
    rarity: 'Legendary',
    isAnimated: true
  },
  {
    id: 'cape_void_dragon',
    name: 'Void Dragon Ender Cape',
    category: 'capes',
    icon: '🐉',
    previewGradient: 'from-purple-900 via-fuchsia-800 to-slate-950',
    description: 'Текстура кожи Эндер Дракона с фиолетовыми частицами портала Края.',
    rarity: 'Epic',
    isAnimated: true
  },
  {
    id: 'cape_minecon_2016',
    name: 'Minecon 2016 Enderman',
    category: 'capes',
    icon: '👾',
    previewGradient: 'from-slate-900 via-indigo-950 to-purple-950',
    description: 'Классический плащ Майнкона с головой Эндермена.',
    rarity: 'Free Pro',
    isAnimated: false
  },
  {
    id: 'cape_cyber_glitch',
    name: 'Cyberpunk Matrix Glitch',
    category: 'capes',
    icon: '⚡',
    previewGradient: 'from-emerald-600 via-teal-700 to-cyan-800',
    description: 'Анимированный зеленый цифровой код матрицы с глитч-эффектом.',
    rarity: 'Legendary',
    isAnimated: true
  },

  // Wings
  {
    id: 'wings_dragon',
    name: '3D Ender Dragon Wings',
    category: 'wings',
    icon: '🪽',
    previewGradient: 'from-purple-950 via-slate-900 to-black',
    description: 'Полномерные анимированные трехмерные крылья Дракона Края со взмахами при полете.',
    rarity: 'Legendary',
    isAnimated: true
  },
  {
    id: 'wings_neon_angel',
    name: 'Neon Cyber Angel Wings',
    category: 'wings',
    icon: '✨',
    previewGradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    description: 'Светящиеся неоновые крылья с мягким градиентным свечением в темноте.',
    rarity: 'Epic',
    isAnimated: true
  },
  {
    id: 'wings_fire_phoenix',
    name: 'Fire Phoenix Blaze Wings',
    category: 'wings',
    icon: '🔥',
    previewGradient: 'from-amber-500 via-orange-600 to-red-700',
    description: 'Огненные крылья Феникса с эффектом вылетающих искр пламени.',
    rarity: 'Legendary',
    isAnimated: true
  },

  // Hats & Halos
  {
    id: 'hat_owner_crown',
    name: 'Delta Owner Golden Crown',
    category: 'hats',
    icon: '👑',
    previewGradient: 'from-amber-400 to-yellow-600',
    description: 'Трехмерная парящая золотая корона с рубиновыми камнями над головой игрока.',
    rarity: 'Owner',
    isAnimated: true
  },
  {
    id: 'hat_neon_halo',
    name: 'Cyber Hologram Halo',
    category: 'hats',
    icon: '💫',
    previewGradient: 'from-teal-300 to-emerald-500',
    description: 'Вращающийся голографический нимб с регулируемой высотой.',
    rarity: 'Epic',
    isAnimated: true
  },
  {
    id: 'hat_cat_ears',
    name: 'RGB Neon Cat Ears',
    category: 'hats',
    icon: '🐱',
    previewGradient: 'from-pink-500 to-rose-500',
    description: 'Светящиеся кошачьи ушки с RGB переливом волны.',
    rarity: 'Free Pro',
    isAnimated: true
  },

  // Trails
  {
    id: 'trail_heart_particles',
    name: 'Love Heart Particle Trail',
    category: 'trails',
    icon: '💖',
    previewGradient: 'from-pink-600 to-rose-700',
    description: 'Шлейф из сердечек при спринте и прыжках.',
    rarity: 'Epic',
    isAnimated: true
  },
  {
    id: 'trail_electric_sparks',
    name: 'Electric Lightning Trail',
    category: 'trails',
    icon: '⚡',
    previewGradient: 'from-yellow-400 to-amber-500',
    description: 'Электрические разряды и молнии под ногами при движении.',
    rarity: 'Legendary',
    isAnimated: true
  },
  {
    id: 'trail_enchant_runes',
    name: 'Galactic Enchant Runes',
    category: 'trails',
    icon: '🔮',
    previewGradient: 'from-indigo-600 to-purple-800',
    description: 'Магические глифы стола зачарований, парящие за игроком.',
    rarity: 'Free Pro',
    isAnimated: true
  },

  // Hit & Kill Sounds
  {
    id: 'sound_skeet_bell',
    name: 'Skeet.cc Ding Bell',
    category: 'sounds',
    icon: '🔔',
    previewGradient: 'from-slate-700 to-slate-900',
    description: 'Легендарный чистый колокольчик при каждом успешном попадании (HitSound).',
    rarity: 'Legendary',
    isAnimated: false
  },
  {
    id: 'sound_neverlose_bubble',
    name: 'Neverlose Water Bubble',
    category: 'sounds',
    icon: '🫧',
    previewGradient: 'from-blue-700 to-cyan-900',
    description: 'Приятный звук водяного пузыря при нанесении критического урона.',
    rarity: 'Epic',
    isAnimated: false
  },
  {
    id: 'sound_cod_hitmarker',
    name: 'Call of Duty Hitmarker',
    category: 'sounds',
    icon: '🎯',
    previewGradient: 'from-amber-700 to-red-950',
    description: 'Классический звук хитмаркера из шутеров.',
    rarity: 'Free Pro',
    isAnimated: false
  },

  // Shaders & Target ESP
  {
    id: 'shader_chams_glass',
    name: 'Delta Glass Chams & Outline',
    category: 'shaders',
    icon: '💎',
    previewGradient: 'from-purple-600 to-pink-600',
    description: 'Шейдер полупрозрачного стекла для моделей игроков с яркой неоновой обводкой.',
    rarity: 'Legendary',
    isAnimated: true
  },
  {
    id: 'shader_glow_bloom',
    name: 'Rainbow Glow Bloom Shader',
    category: 'shaders',
    icon: '🌈',
    previewGradient: 'from-rose-500 via-lime-500 to-sky-500',
    description: 'Мягкое неоновое свечение вокруг брони и мечей противников.',
    rarity: 'Epic',
    isAnimated: true
  }
];

interface CosmeticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeAccount: UserAccount;
  onSelectCape: (capeName: string) => void;
  themeColor: string;
}

export const CosmeticsModal: React.FC<CosmeticsModalProps> = ({
  isOpen,
  onClose,
  activeAccount,
  onSelectCape,
  themeColor
}) => {
  const [activeCategory, setActiveCategory] = useState<'capes' | 'wings' | 'hats' | 'trails' | 'sounds' | 'shaders'>('capes');
  const [selectedItem, setSelectedItem] = useState<CosmeticCape>(COSMETIC_ITEMS[0]);
  const [appliedItems, setAppliedItems] = useState<{ [key: string]: string }>({
    capes: activeAccount.cape || 'Delta Celestial',
    wings: '3D Ender Dragon Wings',
    hats: activeAccount.role === 'developer' ? 'Delta Owner Golden Crown' : 'Cyber Hologram Halo',
    trails: 'Electric Lightning Trail',
    sounds: 'Skeet.cc Ding Bell',
    shaders: 'Delta Glass Chams & Outline'
  });
  const [toast, setToast] = useState<string | null>(null);

  if (!isOpen) return null;

  const isOwner = activeAccount.role === 'developer' || activeAccount.username.toLowerCase() === 'd3xcore';

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleApply = (item: CosmeticCape) => {
    if (item.rarity === 'Owner' && !isOwner) {
      showToast('❌ Этот предмет доступен только создателю d3xcore (👑 OWNER)');
      return;
    }

    setAppliedItems(prev => ({
      ...prev,
      [item.category]: item.name
    }));

    if (item.category === 'capes') {
      onSelectCape(item.name);
    }

    showToast(`✅ "${item.name}" успешно надет!`);
  };

  const filteredItems = COSMETIC_ITEMS.filter(i => i.category === activeCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[85vh] rounded-3xl bg-slate-900/95 border border-purple-500/30 shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-5 bg-slate-950/80 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div 
              style={{ background: `linear-gradient(135deg, ${themeColor}, #ec4899)` }}
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-purple-500/20"
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <span>Delta Cosmetics & Visuals Studio</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  v1.21.4
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Кастомные 3D плащи, крылья, неоновые нимбы, трейлы частиц и шейдеры Chams для вашего персонажа
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Navigation Bar */}
        <div className="px-5 py-2.5 bg-slate-950/40 border-b border-white/5 flex items-center gap-2 overflow-x-auto">
          {[
            { id: 'capes', label: 'Плащи (Capes)', icon: Shirt },
            { id: 'wings', label: '3D Крылья (Wings)', icon: Feather },
            { id: 'hats', label: 'Головные уборы & Нимбы', icon: Crown },
            { id: 'trails', label: 'Трейлы частиц', icon: Zap },
            { id: 'sounds', label: 'HitSounds & Звуки', icon: Volume2 },
            { id: 'shaders', label: 'Target Shaders & Chams', icon: Palette }
          ].map(cat => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-500/30' 
                    : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body: Grid & Item Preview */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Items Grid (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredItems.map(item => {
                const isEquipped = appliedItems[item.category] === item.name;
                const isSelected = selectedItem.id === item.id;
                const isLocked = item.rarity === 'Owner' && !isOwner;

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
                      isSelected 
                        ? 'border-purple-500 bg-purple-950/30 shadow-lg shadow-purple-500/10' 
                        : 'border-white/10 bg-slate-950/60 hover:bg-slate-900/80 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.previewGradient} flex items-center justify-center text-lg shadow-md border border-white/10`}>
                            {item.icon}
                          </div>
                          <div>
                            <h4 className="text-xs font-extrabold text-white line-clamp-1">{item.name}</h4>
                            <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded mt-0.5 inline-block ${
                              item.rarity === 'Owner' 
                                ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                                : item.rarity === 'Legendary'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                : item.rarity === 'Epic'
                                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            }`}>
                              {item.rarity}
                            </span>
                          </div>
                        </div>

                        {isEquipped && (
                          <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-xs">
                            ✓
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-400 mt-2 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>{item.isAnimated ? '✨ Анимированный' : 'Статичный'}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApply(item);
                        }}
                        disabled={isLocked}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all cursor-pointer ${
                          isEquipped
                            ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                            : isLocked
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            : 'bg-purple-600 hover:bg-purple-500 text-white shadow-sm'
                        }`}
                      >
                        {isEquipped ? 'Надето' : isLocked ? 'Закрыто' : 'Надеть'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Item Inspector & 3D Model Preview Card (1 col) */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Предпросмотр</span>
                <span className="text-[10px] font-mono text-purple-300">Delta OpenGL 4.6</span>
              </div>

              {/* 3D Visual Mockup */}
              <div className="mt-3 w-full h-44 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-white/10 flex flex-col items-center justify-center relative overflow-hidden group">
                <div className={`absolute inset-0 bg-gradient-to-br ${selectedItem.previewGradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
                
                {/* Character Glyph */}
                <div className="text-5xl animate-bounce duration-1000 mb-2">
                  {selectedItem.icon}
                </div>
                <div className="text-center px-3 z-10">
                  <h4 className="font-extrabold text-sm text-white">{selectedItem.name}</h4>
                  <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                    Категория: {selectedItem.category.toUpperCase()}
                  </p>
                </div>
              </div>

              {/* Info Details */}
              <div className="mt-4 space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-white/5 flex items-center justify-between">
                  <span className="text-slate-400">Редкость:</span>
                  <span className="font-bold text-amber-400">{selectedItem.rarity}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-white/5 flex items-center justify-between">
                  <span className="text-slate-400">Спецэффекты:</span>
                  <span className="font-bold text-emerald-400">{selectedItem.isAnimated ? 'RGB Glow + 3D Mesh' : 'Standard 2D'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-white/5">
                  <span className="text-slate-400 block mb-1">Описание:</span>
                  <p className="text-slate-300 leading-relaxed text-[11px]">{selectedItem.description}</p>
                </div>
              </div>
            </div>

            {/* Apply Button */}
            <div>
              <button
                onClick={() => handleApply(selectedItem)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-extrabold text-xs shadow-lg shadow-purple-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Применить на персонажа</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer info & Toast */}
        <div className="px-5 py-3 bg-slate-950/90 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Кастомизация видна всем игрокам с Delta Client & OptiFine</span>
          </div>

          {toast && (
            <div className="px-3 py-1 rounded-lg bg-purple-900/90 text-purple-200 border border-purple-400 font-bold text-xs animate-in fade-in">
              {toast}
            </div>
          )}

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors cursor-pointer"
          >
            Закрыть
          </button>
        </div>

      </div>
    </div>
  );
};
