## Context

当前项目是一个使用 React 19 + Vite + TypeScript + Tailwind CSS v4 构建的个人品牌站，处于初始模板状态。目标是添加全屏 Hero Section，包含动态背景和主题切换功能。

项目技术约束：
- 无后端 API，纯前端静态网站
- 部署到 Github Pages，base path 为 `/my-website/`
- 需要支持高/暗模式切换
- 性能要求：首页加载 < 2 秒

## Goals / Non-Goals

**Goals:**
- 实现全屏 Hero Section（100dvh 高度）
- 居中显示用户名字、职业、一句话介绍
- CTA 按钮锚点跳转到项目区
- CSS 动态渐变背景（支持亮/暗主题）
- Canvas 粒子动画叠加层
- 主题切换功能（localStorage 持久化）
- 平滑滚动和无障碍支持

**Non-Goals:**
- 不实现复杂的交互动画效果（用户明确禁止）
- 不实现导航栏
- 不实现后端 API
- 不实现多语言
- 粒子效果不追求复杂效果，简单够用即可

## Decisions

### D1: 主题状态管理方案

**选择**: React useState + useEffect + localStorage

**替代方案考虑:**
- Context API: 过度设计，后续只有 Hero 和 ThemeToggle 两个组件需要主题
- CSS 变量 + data 属性: 需额外维护 CSS 变量映射
- Cookie: 不适合，Storage API 更轻量

**理由**: 当前场景简单，两个组件（HeroSection、ThemeToggle）都在顶层 App 附近，直接用 props 传递或简单自定义 Hook 更轻量。

---

### D2: Canvas 粒子实现方案

**选择**: 原生 Canvas API + requestAnimationFrame

**替代方案考虑:**
- Three.js: 过于重量级，bundle size 增加 500KB+
- particles.js: 需要引入第三方库，依赖管理复杂
- CSS 动画粒子: 难以实现复杂交互

**理由**: 纯 Canvas 实现简单高效，无额外依赖，bundle size 零增长。

---

### D3: 渐变背景实现方案

**选择**: Tailwind CSS 渐变类 + 自定义 keyframes 动画

**替代方案考虑:**
- 纯 CSS 背景图: 不支持动态主题切换
- JavaScript 动态计算渐变: 不必要，CSS 足够
- Canvas 绘制渐变: 与粒子层冲突

**理由**: Tailwind v4 原生支持 dark: 前缀，最简单实现主题切换。

---

### D4: 防止主题闪烁 (FOUC)

**选择**: 在 index.html 中添加内联 script 同步应用主题

**理由**:
- 必须同步执行，在任何 React 渲染之前应用
- localStorage 读取是同步的，可立即应用

---

## Risks / Trade-offs

### R1: 暗色模式下对比度可能不足
- **风险**: 渐变背景 + 粒子可能导致文字可读性下降
- **缓解**: 文字使用高对比度颜色，CTA 按钮添加阴影或背景板

### R2: 移动端性能
- **风险**: Canvas 粒子在低端移动设备可能卡顿
- **缓解**: 粒子数量限制在 50-80 个，使用 requestAnimationFrame

### R3: 主题切换按钮位置
- **风险**: 用户未指定按钮放置位置
- **缓解**: 暂时放置在 Hero Section 右上角，后续可移动

### R4: 用户信息硬编码
- **风险**: 需要确认用户的名字、职业、介绍文案
- **缓解**: 使用占位符，实现后再替换