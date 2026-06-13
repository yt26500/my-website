## ADDED Requirements

### Requirement: 全屏 Hero Section 展示
Hero Section 组件 SHALL 全屏展示，包含名字、职业和一句话介绍。Section 高度应为 100dvh（动态视口高度），在移动端地址栏展开时自适应。

#### Scenario: 桌面端全屏展示
- **GIVEN** 用户在桌面端打开网站
- **WHEN** 页面加载完成
- **THEN** Hero Section 占据整个视口高度，内容垂直水平居中显示

#### Scenario: 移动端地址栏展开时
- **GIVEN** 用户在移动端浏览器打开网站（地址栏可展开/收起）
- **WHEN** 页面加载完成
- **THEN** Hero Section 高度为 100dvh，自适应动态视口高度，内容不超出可视区域

#### Scenario: 内容过长时
- **GIVEN** 用户的名字或职业特长超过一行
- **WHEN** 内容渲染时
- **THEN** 内容自动换行显示，且不超出容器边界导致溢出

---

### Requirement: CTA 按钮锚点跳转
CTA 按钮 SHALL 命名为"查看我的项目"，点击后平滑滚动到项目区域。

#### Scenario: 点击 CTA 按钮
- **GIVEN** 用户在 Hero Section 区域
- **WHEN** 用户点击"查看我的项目"按钮
- **THEN** 页面平滑滚动到 id="projects" 的项目区域

#### Scenario: 项目区域不存在
- **GIVEN** 项目区域（id="projects"）不存在于页面中
- **WHEN** 用户点击 CTA 按钮
- **THEN** 页面不发生跳转，无报错

#### Scenario: 快速连续点击
- **GIVEN** 用户快速连续多次点击 CTA 按钮
- **WHEN** 第一次滚动尚未完成时
- **THEN** 每次点击都会重新触发滚动，以最后一次点击为准

---

### Requirement: 明亮/暗色模式支持
Hero Section SHALL 支持明亮模式和暗色模式，背景、文字颜色随主题切换。

#### Scenario: 亮色模式显示
- **GIVEN** 当前主题为亮色模式
- **WHEN** Hero Section 渲染时
- **THEN** 使用浅色系背景渐变，文字为深色

#### Scenario: 暗色模式显示
- **GIVEN** 当前主题为暗色模式
- **WHEN** Hero Section 渲染时
- **THEN** 使用深色系背景渐变，文字为浅色（#F0F0F0 或更亮）

#### Scenario: 主题切换后立即更新
- **GIVEN** Hero Section 正在显示
- **WHEN** 用户切换主题（从亮色切换到暗色或反之）
- **THEN** Hero Section 背景和文字颜色立即更新，无需刷新页面

---

### Requirement: 无障碍支持
Hero Section SHALL 支持 prefers-reduced-motion，动画应在用户偏好关闭时停止。

#### Scenario: 用户关闭动画效果
- **GIVEN** 用户的操作系统或浏览器设置了 prefers-reduced-motion: reduce
- **WHEN** Hero Section 渲染时
- **THEN** 背景渐变动画和粒子动画均不播放

#### Scenario: 键盘导航
- **GIVEN** 用户使用 Tab 键导航
- **WHEN**焦点移动到 CTA 按钮时
- **THEN** 按钮应有可见的焦点样式（如 outline 或 ring）