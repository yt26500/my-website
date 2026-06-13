import type { Theme } from '../hooks/useTheme';
import { ParticleCanvas } from './ParticleCanvas';

interface HeroSectionProps {
  theme: Theme;
}

// TODO: 替换为你的实际信息
const PERSONAL_INFO = {
  name: '[Your Name]',
  title: '[Your Title]',
  tagline: 'Building digital experiences that matter',
};

export function HeroSection({ theme }: HeroSectionProps) {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center gradient-bg overflow-hidden"
      style={{ scrollMarginTop: '64px' }}
    >
      {/* 粒子背景层 */}
      <ParticleCanvas theme={theme} />

      {/* 内容层 */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        {/* 名字 */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
          {PERSONAL_INFO.name}
        </h1>

        {/* 职业 */}
        <p className="text-xl md:text-2xl text-cyan-100 mb-6 drop-shadow">
          {PERSONAL_INFO.title}
        </p>

        {/* 一句话介绍 */}
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto">
          {PERSONAL_INFO.tagline}
        </p>

        {/* CTA 按钮 */}
        <button
          onClick={scrollToProjects}
          className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-cyan-900"
        >
          查看我的项目
        </button>
      </div>

      {/* 向下滚动提示 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-white/60"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}