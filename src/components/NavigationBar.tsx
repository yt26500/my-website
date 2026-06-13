interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: '首页', href: '#hero' },
  { label: '项目', href: '#projects' },
  { label: '联系我', href: '#contact' },
];

// TODO: 替换为你的实际名字或 Logo
const SITE_NAME = '[Your Name]';

interface NavigationBarProps {
  theme: 'light' | 'dark';
}

export function NavigationBar({}: NavigationBarProps) {
  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-12
                 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md
                 border-b border-gray-200 dark:border-gray-700
                 transition-colors duration-300"
    >
      {/* 左侧：Logo/名字 */}
      <button
        onClick={() => scrollToSection('#hero')}
        className="text-xl font-bold text-gray-900 dark:text-white
                   hover:text-cyan-600 dark:hover:text-cyan-400
                   transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded px-2 py-1"
      >
        {SITE_NAME}
      </button>

      {/* 右侧：导航链接 */}
      <ul className="flex items-center gap-6 md:gap-8">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <button
              onClick={() => scrollToSection(item.href)}
              className="text-gray-700 dark:text-gray-300
                         hover:text-cyan-600 dark:hover:text-cyan-400
                         font-medium transition-colors
                         focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded px-2 py-1"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}