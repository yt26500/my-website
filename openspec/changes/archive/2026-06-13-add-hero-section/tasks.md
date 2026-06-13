## 1. 基础准备

- [x] 1.1 在 index.html 添加防止主题闪烁的内联 script
- [x] 1.2 创建 src/hooks 目录和 useTheme.ts Hook 基础结构
- [x] 1.3 在 index.css 添加平滑滚动和渐变动画 CSS

## 2. 主题功能 (Phase 1)

- [x] 2.1 实现 useTheme Hook（useState + localStorage 持久化）
- [x] 2.2 实现 ThemeToggle 组件（切换按钮）
- [x] 2.3 在 App.tsx 集成主题状态，应用到 html 元素

**Phase 1 完成标志**: 点击按钮可以切换亮/暗主题，刷新后主题保持

## 3. 粒子画布

- [x] 3.1 创建 ParticleCanvas 组件（Canvas 初始化和渲染）
- [x] 3.2 实现粒子生成逻辑（位置、速度、大小随机）
- [x] 3.3 实现粒子动画循环（requestAnimationFrame）
- [x] 3.4 适配亮/暗主题的粒子颜色
- [x] 3.5 添加 visibilitychange 暂停优化
- [x] 3.6 添加 prefers-reduced-motion 支持

**Phase 2 完成标志**: 页面上显示动态粒子动画，支持主题切换颜色变化

## 4. Hero Section 主组件

- [x] 4.1 创建 HeroSection 组件基础结构（全屏高度 100dvh）
- [x] 4.2 实现内容布局（名字、职业、介绍文案的占位符）
- [x] 4.3 实现 CTA 按钮（锚点跳转到 #projects）
- [x] 4.4 添加 CSS 动态渐变背景（支持亮/暗主题）
- [x] 4.5 叠加 ParticleCanvas 组件到背景层
- [x] 4.6 添加响应式处理（移动端适配）

**Phase 3 完成标志**: Hero Section 全屏显示，有渐变背景和粒子效果，CTA 按钮可跳转

## 5. 最终集成

- [x] 5.1 在 App.tsx 引入 HeroSection 组件
- [x] 5.2 确认主题切换在 Hero Section 上生效 (代码已就绪)
- [x] 5.3 验证所有无障碍功能（键盘导航、reduced-motion）(代码已实现)
- [x] 5.4 开发环境预览测试

**Phase 4 完成标志**: 完整功能在开发环境运行正常，等待用户确认

---

## 任务说明

- **Phase 1**: 主题切换基础功能，是后续 UI 的前提
- **Phase 2**: Canvas 粒子，可以独立验证动画效果
- **Phase 3**: Hero Section 主组件，整合背景和粒子
- **Phase 4**: 最终集成测试

每个 Phase 完成后我会暂停，等待你 review 确认后再继续下一个 Phase。