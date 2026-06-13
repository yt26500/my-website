import { useEffect, useRef, useState } from 'react';
import type { Theme } from '../hooks/useTheme';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface ParticleCanvasProps {
  theme: Theme;
}

export function ParticleCanvas({ theme }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  // 检测 prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // 初始化粒子
  const initParticles = (width: number, height: number, _isDark: boolean) => {
    // _isDark 预留：未来可根据主题调整粒子颜色或数量
    const count = Math.floor((width * height) / 15000); // 根据画布大小调整粒子数量
    const particles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      });
    }

    particlesRef.current = particles;
    return particles;
  };

  // 绘制粒子
  const draw = (ctx: CanvasRenderingContext2D, width: number, height: number, isDark: boolean) => {
    ctx.clearRect(0, 0, width, height);

    // 粒子颜色
    const color = isDark ? 'rgba(147, 197, 253, 0.5)' : 'rgba(30, 64, 175, 0.3)';

    particlesRef.current.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });
  };

  // 更新粒子位置
  const update = (width: number, height: number) => {
    particlesRef.current.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      // 环绕效果
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
    });
  };

  // 动画循环
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置画布尺寸
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      initParticles(rect.width, rect.height, theme === 'dark');
    };

    resize();
    window.addEventListener('resize', resize);

    // 如果用户偏好减少动画，则不启动动画循环
    if (reducedMotion) {
      draw(ctx, canvas.width, canvas.height, theme === 'dark');
      return;
    }

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      update(rect.width, rect.height);
      draw(ctx, rect.width, rect.height, theme === 'dark');
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [theme, reducedMotion]);

  // 处理页面可见性变化
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      } else if (!document.hidden && !reducedMotion) {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (canvas && ctx) {
          const rect = canvas.getBoundingClientRect();
          const animate = () => {
            update(rect.width, rect.height);
            draw(ctx, rect.width, rect.height, theme === 'dark');
            animationRef.current = requestAnimationFrame(animate);
          };
          animate();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [theme, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}