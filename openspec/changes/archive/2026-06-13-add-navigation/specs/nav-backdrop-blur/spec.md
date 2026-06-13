## ADDED Requirements

### Requirement: 导航栏背景模糊效果
导航栏 SHALL 具有背景模糊效果（backdrop-filter: blur），使内容在导航栏下方滚动时产生磨砂玻璃般的效果。

#### Scenario: 导航栏背景模糊
- **GIVEN** 导航栏已渲染
- **WHEN** 页面加载完成
- **THEN** 导航栏背景具有 blur 效果，产生磨砂玻璃质感

#### Scenario: 滚动时背景模糊效果持续
- **GIVEN** 导航栏固定在顶部且有背景模糊
- **WHEN** 用户向下滚动页面，内容在导航栏下方移动
- **THEN** 背景模糊效果持续存在，内容呈模糊显示

---

### Requirement: 背景模糊与主题适配
背景模糊效果 SHALL 适配亮色和暗色模式。

#### Scenario: 亮色模式背景模糊
- **GIVEN** 当前为亮色模式
- **WHEN** 导航栏渲染时
- **THEN** 使用浅色半透明背景（如 bg-white/80）配合 blur 效果

#### Scenario: 暗色模式背景模糊
- **GIVEN** 当前为暗色模式
- **WHEN** 导航栏渲染时
- **THEN** 使用深色半透明背景（如 bg-gray-900/80）配合 blur 效果

---

### Requirement: 背景模糊性能优化
背景模糊效果 SHALL 在低端设备上可优雅降级。

#### Scenario: 浏览器不支持 backdrop-filter
- **GIVEN** 用户浏览器不支持 backdrop-filter
- **WHEN** 导航栏渲染时
- **THEN** 导航栏显示普通半透明背景（降级方案）

#### Scenario: prefers-reduced-motion 时保持模糊
- **GIVEN** 用户设置了 prefers-reduced-motion: reduce
- **WHEN** 导航栏渲染时
- **THEN** 背景模糊效果继续显示（模糊是静态效果，不同于动画）