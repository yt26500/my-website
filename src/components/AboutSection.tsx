const BIO_PARAGRAPHS = [
  'I am a passionate software developer with expertise in building modern web applications. With several years of experience in the tech industry, I specialize in creating intuitive and performant user interfaces.',
  'My journey in technology started with a curiosity for how things work, which evolved into a career focused on crafting elegant solutions to complex problems. I believe in continuous learning and staying up-to-date with the latest technologies.',
  'When I am not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.',
];

const BRAND_TAG = '联合国秘书会';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 px-4 bg-white dark:bg-slate-900"
      style={{ scrollMarginTop: '64px' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
        </div>

        {/* 主要内容区域：照片 + 简介 */}
        <div className="flex flex-col md:flex-row items-start gap-12 mb-12">
          {/* 左侧：照片 */}
          <div className="w-full md:w-1/3 flex-shrink-0">
            <div className="relative">
              <img
                src="https://placehold.co/400x500/1a1a2e/cyan?text=Your+Photo"
                alt="Your Photo"
                loading="lazy"
                className="w-full max-w-sm mx-auto rounded-xl shadow-lg"
              />
            </div>
          </div>

          {/* 右侧：个人简介 */}
          <div className="flex-1">
            {BIO_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* 下方：品牌标签 */}
        <div className="text-center pt-8 border-t border-gray-200 dark:border-gray-700">
          <span className="inline-block px-6 py-3 bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200 rounded-full font-medium">
            {BRAND_TAG}
          </span>
        </div>
      </div>
    </section>
  );
}