import React, { useEffect, useRef, useState } from 'react';

interface GameCanvasProps {
  isNight: boolean;
  espEnabled: boolean;
  tracersEnabled: boolean;
  fullbrightEnabled: boolean;
  chinaHatEnabled?: boolean;
  predictionsEnabled?: boolean;
  soundEspEnabled?: boolean;
  hitboxesExpanded?: boolean;
  onAttack: () => void;
  targetHealth: number;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  isNight,
  espEnabled,
  tracersEnabled,
  fullbrightEnabled,
  chinaHatEnabled = true,
  predictionsEnabled = true,
  soundEspEnabled = false,
  hitboxesExpanded = false,
  onAttack,
  targetHealth
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.025;
      const width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
      const height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

      // Sky & Horizon gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      if (fullbrightEnabled) {
        skyGrad.addColorStop(0, '#0284c7');
        skyGrad.addColorStop(0.5, '#38bdf8');
        skyGrad.addColorStop(0.52, '#15803d');
        skyGrad.addColorStop(1, '#052e16');
      } else if (isNight) {
        skyGrad.addColorStop(0, '#020617');
        skyGrad.addColorStop(0.45, '#0f172a');
        skyGrad.addColorStop(0.52, '#064e3b');
        skyGrad.addColorStop(1, '#022c22');
      } else {
        skyGrad.addColorStop(0, '#3b82f6');
        skyGrad.addColorStop(0.48, '#60a5fa');
        skyGrad.addColorStop(0.52, '#16a34a');
        skyGrad.addColorStop(1, '#14532d');
      }

      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Distant Voxel Mountains / Terrain
      ctx.fillStyle = isNight && !fullbrightEnabled ? '#064e3b' : '#15803d';
      ctx.beginPath();
      ctx.moveTo(0, height * 0.52);
      for (let x = 0; x <= width; x += 30) {
        const h = Math.sin(x * 0.005 + 1) * 35 + Math.cos(x * 0.015) * 20;
        ctx.lineTo(x, height * 0.52 - h);
      }
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.fill();

      // Sun or Moon
      if (isNight && !fullbrightEnabled) {
        // Moon
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(width * 0.75, height * 0.15, 45, 45);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(width * 0.75 + 6, height * 0.15 + 6, 12, 12);
        ctx.fillRect(width * 0.75 + 24, height * 0.15 + 24, 10, 10);
      } else {
        // Sun
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(width * 0.25, height * 0.12, 50, 50);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(width * 0.25 + 5, height * 0.12 + 5, 40, 40);
      }

      // Voxel Floor Grid (perspective 3D grid)
      ctx.strokeStyle = isNight && !fullbrightEnabled ? 'rgba(16, 185, 129, 0.15)' : 'rgba(34, 197, 94, 0.3)';
      ctx.lineWidth = 1;
      const vanishingX = width / 2;
      const vanishingY = height * 0.52;

      for (let i = -10; i <= 10; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishingX, vanishingY);
        ctx.lineTo(vanishingX + i * 160, height);
        ctx.stroke();
      }

      for (let y = vanishingY; y < height; y += (y - vanishingY) * 0.3 + 12) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Target Enemy Position (Moving smoothly)
      const targetX = width / 2 + Math.sin(time * 1.5) * 45;
      const targetY = height * 0.58 + Math.cos(time * 2) * 6;
      const targetH = 130;

      // Trajectory Predictions (Arc from player to target)
      if (predictionsEnabled) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(width * 0.3, height * 0.85);
        ctx.quadraticCurveTo(width * 0.4, height * 0.35, targetX, targetY - 40);
        ctx.stroke();
        ctx.setLineDash([]);

        // Landing prediction ring
        ctx.strokeStyle = '#38bdf8';
        ctx.beginPath();
        ctx.ellipse(targetX, targetY + 60, 24, 10, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Tracers line from screen center
      if (tracersEnabled) {
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(width / 2, height / 2);
        ctx.lineTo(targetX, targetY - 20);
        ctx.stroke();
      }

      // Sound ESP ripple rings around feet
      if (soundEspEnabled) {
        const ringRadius = (time * 40) % 60 + 15;
        const ringOpacity = Math.max(0, 1 - ringRadius / 75);
        ctx.strokeStyle = `rgba(234, 179, 8, ${ringOpacity})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(targetX, targetY + 60, ringRadius * 1.5, ringRadius * 0.6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Player Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.beginPath();
      ctx.ellipse(targetX, targetY + targetH / 2 + 10, 35, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Enemy Body Parts (Minecraft style)
      // Head
      ctx.fillStyle = '#f59e0b'; // skin
      ctx.fillRect(targetX - 16, targetY - 60, 32, 32);
      // Diamond Helmet
      ctx.fillStyle = '#06b6d4';
      ctx.fillRect(targetX - 18, targetY - 64, 36, 14);
      // Eyes
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(targetX - 10, targetY - 48, 6, 6);
      ctx.fillRect(targetX + 4, targetY - 48, 6, 6);
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(targetX - 8, targetY - 46, 4, 4);
      ctx.fillRect(targetX + 6, targetY - 46, 4, 4);

      // CHINA HAT (3D Rotating cone over head if enabled!)
      if (chinaHatEnabled) {
        const hatRadius = 38;
        const hatHeight = 22;
        const hatCenterY = targetY - 70;
        const hatHue = (time * 60) % 360;

        ctx.save();
        ctx.fillStyle = `hsla(${hatHue}, 90%, 55%, 0.65)`;
        ctx.strokeStyle = `hsl(${hatHue}, 100%, 70%)`;
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(targetX, hatCenterY - hatHeight);
        ctx.lineTo(targetX - hatRadius, hatCenterY);
        ctx.lineTo(targetX + hatRadius, hatCenterY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Hat Rim Ellipse
        ctx.beginPath();
        ctx.ellipse(targetX, hatCenterY, hatRadius, 10, 0, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hatHue}, 95%, 60%, 0.4)`;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Torso (Diamond Chestplate)
      ctx.fillStyle = '#06b6d4';
      ctx.fillRect(targetX - 20, targetY - 28, 40, 46);
      ctx.fillStyle = '#0891b2';
      ctx.fillRect(targetX - 12, targetY - 24, 24, 38);

      // Left Arm & Right Arm (Holding sword)
      ctx.fillStyle = '#06b6d4';
      ctx.fillRect(targetX - 32, targetY - 28, 10, 42); // Left arm
      ctx.fillRect(targetX + 22, targetY - 28, 10, 42); // Right arm

      // Diamond Sword / Mace in hand
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(targetX + 26, targetY - 48, 6, 26);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(targetX + 24, targetY - 22, 10, 6);

      // Legs (Diamond Leggings & Boots)
      ctx.fillStyle = '#0891b2';
      ctx.fillRect(targetX - 18, targetY + 18, 16, 40);
      ctx.fillRect(targetX + 2, targetY + 18, 16, 40);
      ctx.fillStyle = '#164e63';
      ctx.fillRect(targetX - 20, targetY + 48, 18, 14);
      ctx.fillRect(targetX + 2, targetY + 48, 18, 14);

      // Hitboxes Expansion Box
      if (hitboxesExpanded) {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(targetX - 55, targetY - 80, 110, 155);
        ctx.setLineDash([]);
      }

      // ESP 2D Box & Glow & Health bar
      if (espEnabled) {
        // Red / Cyan glow border
        ctx.strokeStyle = targetHealth < 6 ? '#ef4444' : '#06b6d4';
        ctx.lineWidth = 2;
        ctx.strokeRect(targetX - 38, targetY - 70, 76, 140);

        // Fill tint
        ctx.fillStyle = targetHealth < 6 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(6, 182, 212, 0.12)';
        ctx.fillRect(targetX - 38, targetY - 70, 76, 140);

        // Health Bar on left side of ESP box
        const hpPercent = Math.max(0, targetHealth / 20);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(targetX - 44, targetY - 70, 4, 140);
        ctx.fillStyle = hpPercent > 0.5 ? '#22c55e' : hpPercent > 0.25 ? '#eab308' : '#ef4444';
        ctx.fillRect(targetX - 44, targetY + 70 - 140 * hpPercent, 4, 140 * hpPercent);

        // Nametag
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.roundRect(targetX - 65, targetY - 100, 130, 24, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = 'bold 12px "Plus Jakarta Sans", monospace';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText(`Target_Enemy [${targetHealth.toFixed(1)}❤]`, targetX, targetY - 84);
      }

      // Crosshair in screen center
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 8, height / 2);
      ctx.lineTo(width / 2 + 8, height / 2);
      ctx.moveTo(width / 2, height / 2 - 8);
      ctx.lineTo(width / 2, height / 2 + 8);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    isNight, 
    espEnabled, 
    tracersEnabled, 
    fullbrightEnabled, 
    chinaHatEnabled, 
    predictionsEnabled, 
    soundEspEnabled, 
    hitboxesExpanded, 
    targetHealth
  ]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    onAttack();
  };

  return (
    <div className="absolute inset-0 overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="w-full h-full cursor-crosshair block"
      />
    </div>
  );
};
