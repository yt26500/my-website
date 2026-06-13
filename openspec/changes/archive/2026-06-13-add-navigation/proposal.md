## Why

个人品牌站需要顶部导航栏，方便用户快速导航到网站的各个部分。固定在顶部的导航可以提升用户体验，让用户随时都能访问主要内容区域。

## What Changes

- 新增顶部固定导航栏组件（fixed 定位，固定在页面顶部）
- 左侧显示个人 Logo 或名字
- 右侧导航链接：首页、项目、联系我
- 点击导航链接平滑滚动到对应 section
- 导航栏背景模糊效果（backdrop-filter: blur）
- 导航栏支持亮色/暗色模式

## Capabilities

### New Capabilities

- **navigation-bar**: 顶部固定导航栏，包含 Logo/名字区域和导航链接
- **nav-smooth-scroll**: 点击导航链接平滑滚动到目标 section
- **nav-backdrop-blur**: 导航栏背景模糊效果

### Modified Capabilities

- （无）

## Impact

- 新增 `src/components/NavigationBar.tsx` 组件
- 修改 `src/App.tsx` 在顶部引入导航栏
- 需要为各 section 添加对应 id（首页: #hero, 项目: #projects, 联系: #contact）

**Out-of-Scope（不开发）:**
- 搜索功能
- 多级下拉菜单
- 用户登录和注册