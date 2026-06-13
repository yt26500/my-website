import { useTheme } from './hooks/useTheme';
import { ThemeToggle } from './components/ThemeToggle';
import { NavigationBar } from './components/NavigationBar';
import { HeroSection } from './components/HeroSection';
import { ProjectSection } from './components/ProjectSection';
import { AboutSection } from './components/AboutSection';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      <NavigationBar theme={theme} />

      {/* Hero Section */}
      <HeroSection theme={theme} />

      {/* 项目区域 */}
      <ProjectSection />

      {/* 关于我区域 */}
      <AboutSection />

      {/* 联系我区域 */}
      <section
        id="contact"
        className="min-h-[50vh] bg-white dark:bg-gray-800 py-20"
        style={{ scrollMarginTop: '64px' }}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-8">
            联系我
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            期待与您的交流
          </p>
        </div>
      </section>
    </>
  );
}

export default App;