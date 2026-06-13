## Why

个人品牌站需要展示项目作品，让访问者快速了解开发者的实际能力和经验。项目展示区使用卡片布局，可以直观地展示项目截图、名称、简介和 Github 链接。

## What Changes

- 新增项目展示区域组件，显示在 Hero Section 下方
- 卡片式布局，每个卡片包含：项目截图、项目名称、项目简介、Github 链接
- 至少展示 4 个项目卡片
- 鼠标悬浮时的微特效（	transform、shadow 变化）
- 修改 Hero Section 的 CTA 按钮锚点从 #projects 改为保留但确保正确跳转
- 项目卡片支持亮色/暗色模式
- 图片使用 lazy loading 优化性能

## Capabilities

### New Capabilities

- **project-cards**: 项目卡片组件，包含截图、名称、简介、GitHub 链接
- **project-grid**: 项目卡片网格布局（2x2 或响应式）
- **project-hover-effect**: 鼠标悬浮微特效

### Modified Capabilities

- **hero-section**: CTA 按钮锚点目标调整（确保跳转到项目展示区）

## Impact

- 新增 `src/components/ProjectSection.tsx` 组件
- 新增 `src/components/ProjectCard.tsx` 组件
- 修改 `src/components/HeroSection.tsx` 中的 CTA 按钮跳转逻辑
- 修改 `src/App.tsx` 中的 section 布局

**Out-of-Scope（不开发）:**
- 项目详情页
- 项目搜索功能
- 项目分类/筛选功能