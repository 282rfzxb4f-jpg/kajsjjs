import React, { useState } from 'react';
import { HUDElementConfig } from '../types';
import { Move, Eye, EyeOff, RotateCcw, Check, SlidersHorizontal, Lock, Unlock } from 'lucide-react';

interface HUDEditorProps {
  isOpen: boolean;
  onClose: () => void;
  configs: HUDElementConfig[];
  onUpdateConfig: (id: string, updates: Partial<HUDElementConfig>) => void;
  onResetConfigs: () => void;
}

export const HUDEditor: React.FC<HUDEditorProps> = ({
  isOpen,
  onClose,
  configs,
  onUpdateConfig,
  onResetConfigs
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(false);

  if (!isOpen) return null;

  const handleDragStart = (id: string, startX: number, startY: number, e: React.MouseEvent) => {
    if (isLocked) return;
    e.preventDefault();
    setSelectedId(id);

    const initialMouseX = e.clientX;
    const initialMouseY = e.clientY;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - initialMouseX;
      const deltaY = moveEvent.clientY - initialMouseY;
      const newX = Math.max(0, Math.min(window.innerWidth - 200, startX + deltaX));
      const newY = Math.max(0, Math.min(window.innerHeight - 100, startY + deltaY));
      onUpdateConfig(id, { x: Math.round(newX), y: Math.round(newY) });
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div className="fixed inset-0 z-40 bg-blue-950/20 backdrop-blur-[2px] border-4 border-blue-500/30 pointer-events-auto select-none">
      {/* Top Banner with HUD Editor Controls */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 px-6 py-3 rounded-2xl bg-slate-950/90 backdrop-blur-xl border border-white/15 shadow-2xl flex items-center gap-5 z-50 text-white">
        <div className="flex items-center gap-2 font-bold text-sm">
          <Move className="w-4 h-4 text-blue-400" />
          <span>HUD Editor (Редактор оверлея)</span>
        </div>

        <div className="h-5 w-[1px] bg-white/10" />

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLocked(!isLocked)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
              isLocked
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-white/10'
            }`}
          >
            {isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            <span>{isLocked ? 'Заблокировано' : 'Разблокировано'}</span>
          </button>

          <button
            onClick={onResetConfigs}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 flex items-center gap-1.5 transition-colors"
            title="Сбросить все элементы в начальные позиции"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Сбросить позиции</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/30 flex items-center gap-1.5 transition-colors"
          >
            <Check className="w-4 h-4" />
            <span>Сохранить и выйти</span>
          </button>
        </div>
      </div>

      {/* Interactive Draggable bounding boxes on all HUD elements */}
      {configs.map(el => {
        const isSelected = selectedId === el.id;

        return (
          <div
            key={el.id}
            style={{
              left: `${el.x}px`,
              top: `${el.y}px`,
              transform: `scale(${el.scale})`
            }}
            onMouseDown={e => handleDragStart(el.id, el.x, el.y, e)}
            className={`absolute z-40 cursor-grab active:cursor-grabbing p-2 rounded-xl border-2 border-dashed transition-shadow ${
              isSelected
                ? 'border-blue-400 bg-blue-500/20 shadow-xl shadow-blue-500/30 ring-2 ring-blue-400/50'
                : 'border-white/40 hover:border-blue-400/70 bg-slate-900/40 hover:bg-blue-500/10'
            }`}
          >
            {/* Header Badge */}
            <div className="flex items-center justify-between gap-2 px-2 py-1 rounded-md bg-slate-950/90 text-white text-[11px] font-bold mb-1 shadow">
              <span className="flex items-center gap-1">
                <Move className="w-3 h-3 text-blue-400" />
                {el.name}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={e => {
                    e.stopPropagation();
                    onUpdateConfig(el.id, { visible: !el.visible });
                  }}
                  className="p-1 hover:text-blue-400"
                  title="Скрыть/Показать"
                >
                  {el.visible ? (
                    <Eye className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <EyeOff className="w-3 h-3 text-red-400" />
                  )}
                </button>
              </div>
            </div>

            <div className="text-[9px] font-mono text-slate-300 text-center bg-black/40 rounded px-1">
              X: {el.x} | Y: {el.y} | Масштаб: {el.scale}x
            </div>
          </div>
        );
      })}
    </div>
  );
};
