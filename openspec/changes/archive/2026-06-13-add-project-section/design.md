## Context

当前个人品牌站已完成Hero Section的展示，但缺少项目作品展示区域。访问者无法通过网站了解开发者的实际项目经验。

**现有组件:**
- `HeroSection.tsx` - 已有跳转到 `#projects` 的CTA按钮
- `ParticleCanvas.tsx` - 粒子背景组件
- `ThemeToggle.tsx` - 主题切换组件
- `NavigationBar.tsx` - 导航栏组件
- `useTheme.ts` - 主题hook

**技术栈:**
- React 19 + Vite 7 + TypeScript
- Tailwind CSS v4
- 部署在 GitHub Pages，base path 为 `/my-website/`

## Goals / Non-Goals

**Goals:**
- 在Hero Section下方添加项目展示区
- 卡片式布局展示4+个项目，每个卡片含：截图、名称、简介、Github链接
- 鼠标悬浮微特效（transform上移 + shadow增强）
- 支持亮色/暗色模式
- 图片使用lazy loading
- Hero CTA按钮能正确跳转到项目区

**Non-Goals:**
- 项目详情页
- 项目搜索功能
- 项目分类/筛选功能

## Decisions

1. **组件拆分策略**: 将项目展示区拆分为 `ProjectSection.tsx`（容器）和 `ProjectCard.tsx`（卡片）两个组件，符合单一职责原则，便于维护和复用。

2. **卡片数据管理**: 使用静态数据数组定义项目信息，后续可轻松扩展为从外部JSON或API获取。

3. **悬浮特效方案**: 使用Tailwind的 `hover:translate-y-[-4px]` 和 `hover:shadow-xl` 实现微妙的上升和阴影增强效果，配合 `transition-all duration-300` 保证动画流畅。

4. **截图处理**: 使用placeholder图片作为项目截图（考虑到真实截图可能需要后续添加），所有图片添加 `loading="lazy"` 属性。

5. **暗色模式**: 使用Tailwind的 `dark:` 前缀为暗色模式定义专属样式，确保卡片背景、文字颜色与全局主题一致。

## Risks / Trade-offs

- **风险**: 如果项目截图图片较大，可能影响加载性能 →  mitigation: 使用lazy loading + 考虑后续添加图片压缩
- **trade-off**: 使用静态数据而非动态CMS，灵活度较低，但实现简单且满足当前需求