## Context

当前项目是一个使用 React 19 + Vite + TypeScript + Tailwind CSS v4 构建的个人品牌站。已有 Hero Section 和项目展示区域，计划添加顶部导航栏提升网站导航体验。

现有组件：
- HeroSection.tsx（id="hero"）
- 项目展示区域（id="projects"）
- 主题切换功能

项目技术约束：
- 无后端 API，纯前端静态网站
- 部署到 Github Pages，base path 为 /my-website/
- 需要支持亮/暗模式切换

## Goals / Non-Goals

**Goals:**
- 实现固定在页面顶部的导航栏
- 左侧显示个人 Logo 或名字
- 右侧显示导航链接：首页、项目、联系我
- 点击导航链接平滑滚动到对应 section
- 导航栏背景模糊效果（backdrop-filter: blur）
- 支持亮色/暗色模式

**Non-Goals:**
- 不实现搜索功能
- 不实现多级下拉菜单
- 不实现用户登录和注册
- 不实现移动端汉堡菜单（当前仅实现桌面端）

## Decisions

### D1: 导航栏定位方案

**选择**: fixed 定位 + z-index 确保在最上层

**替代方案考虑:**
- sticky 定位: 在某些浏览器中滚动时可能不够稳定
- absolute 定位: 需要额外的滚动监听来维持位置

**理由**: fixed 定位最稳定，确保导航栏始终可见。

---

### D2: 平滑滚动实现

**选择**: 使用 scrollIntoView with behavior: 'smooth'

**替代方案考虑:**
- CSS scroll-behavior: smooth: 全局设置，已在 index.css 中实现
- JavaScript 手动计算滚动: 过于复杂

**理由**: CSS 全局平滑滚动已配置好，按钮点击使用 scrollIntoView 即可，两者可以共存。

---

### D3: 背景模糊实现

**选择**: Tailwind 的 backdrop-blur 工具类

**替代方案考虑:**
- CSS backdrop-filter: 手动编写
- 纯半透明背景: 降级方案

**理由**: Tailwind v4 原生支持 backdrop-blur，最简方案。兼容性可接受，不支持时显示半透明背景。

---

### D4: 响应式设计

**选择**: 桌面端显示完整导航，移动端暂不实现复杂交互

**替代方案考虑:**
- 桌面端和移动端使用不同布局
- 移动端使用汉堡菜单

**理由**: 当前 MVP 阶段先实现桌面端，移动端可以作为后续迭代。

---

## Risks / Trade-offs

### R1: Logo/名字内容
- **风险**: 需要用户提供具体内容
- **缓解**: 使用占位符，后续替换

### R2: #contact section 不存在
- **风险**: "联系我"链接目标不存在
- **缓解**: 添加 id="contact" 的空 section 或预留

### R3: 导航栏遮挡内容
- **风险**: 固定导航栏可能遮挡内容
- **缓解**: 导航栏使用固定高度，内容区域添加 padding-top 或使用 scroll-margin-top