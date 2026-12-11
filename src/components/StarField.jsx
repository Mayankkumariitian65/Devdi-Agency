import { useEffect, useRef } from 'react';
import { useMotionPreference } from '../hooks/useMotionPreference';

// Lightweight canvas star field with glowing stars, subtle constellations, and occasional shooting stars.
export default function StarField() {
  const canvasRef = useRef(null);
  const { prefersReducedMotion, isLowPowerDevice } = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = isLowPowerDevice ? 55 : 110;
    const stars = Array.from({ length: starCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.35,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.14,
      alpha: Math.random() * 0.65 + 0.25,
      hue: idx % 3 === 0 ? '#35B8FF' : idx % 3 === 1 ? '#A020F0' : '#F8FAFC',
    }));

    const shootingStar = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle constellations between nearby stars
      if (!isLowPowerDevice) {
        ctx.lineWidth = 0.5;
        for (let i = 0; i < stars.length; i += 3) {
          for (let j = i + 1; j < Math.min(stars.length, i + 8); j++) {
            const dx = stars[i].x - stars[j].x;
            const dy = stars[i].y - stars[j].y;
            const dist = dx * dx + dy * dy;
            if (dist < 13000) {
              ctx.strokeStyle = 'rgba(139, 25, 255, 0.11)';
              ctx.beginPath();
              ctx.moveTo(stars[i].x, stars[i].y);
              ctx.lineTo(stars[j].x, stars[j].y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw stars
      for (const s of stars) {
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;
          if (s.y < 0) s.y = height;
          if (s.y > height) s.y = 0;
        }
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Occasional shooting star
      if (!prefersReducedMotion && !isLowPowerDevice) {
        if (!shootingStar.active && Math.random() < 0.004) {
          shootingStar.active = true;
          shootingStar.x = Math.random() * width * 0.7;
          shootingStar.y = Math.random() * height * 0.35;
          shootingStar.vx = 8 + Math.random() * 4;
          shootingStar.vy = 3.5 + Math.random() * 2;
          shootingStar.life = 28;
        }

        if (shootingStar.active) {
          const grad = ctx.createLinearGradient(
            shootingStar.x,
            shootingStar.y,
            shootingStar.x - shootingStar.vx * 4,
            shootingStar.y - shootingStar.vy * 4
          );
          grad.addColorStop(0, 'rgba(53, 184, 255, 0.95)');
          grad.addColorStop(1, 'rgba(139, 25, 255, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(shootingStar.x - shootingStar.vx * 4, shootingStar.y - shootingStar.vy * 4);
          ctx.stroke();

          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life -= 1;
          if (shootingStar.life <= 0) shootingStar.active = false;
        }
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [prefersReducedMotion, isLowPowerDevice]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}
