## Why

个人品牌站需要一个引人注目的首屏入口，当访客打开网站时，Hero Section 是第一时间呈现的核心区域。它承担着品牌认知、引导操作的关键任务。科技感渐变背景 + 动态粒子效果能快速建立专业形象，同时模式切换功能提升用户体验。

## What Changes

- 新增 Hero Section 组件，全屏展示名字、职业和一句话介绍
- CSS 动态渐变背景（支持亮色/暗色模式）
- Canvas 粒子动画叠加层
- 主题切换功能（useState + localStorage 持久化）
- CTA 按钮，点击后平滑滚动到项目区域
- 平滑滚动支持（scroll-behavior: smooth）
- 支持 prefers-reduced-motion（无障碍）

## Capabilities

### New Capabilities

- **hero-section**: 全屏高度 Hero 组件，包含名字、职业、介绍、CTA 按钮、动态背景
- **theme-toggle**: 明亮/暗黑模式切换功能，支持 localStorage 持久化
- **particle-canvas**: Canvas 粒子动画组件，叠加在渐变背景之上

### Modified Capabilities

- （无）

## Impact

- 新增 `src/components/HeroSection.tsx` 组件
- 新增 `src/components/ThemeToggle.tsx` 组件
- 新增 `src/components/ParticleCanvas.tsx` 组件
- 新增 `src/hooks/useTheme.ts` 自定义 Hook
- 修改 `src/App.tsx` 引入 Hero Section
- 无需新增依赖（纯 CSS + 原生 Canvas）