## ADDED Requirements

### Requirement: 主题状态管理
系统 SHALL 使用 React useState 管理当前主题状态，支持明亮模式和暗色模式两种状态。

#### Scenario: 初始加载默认亮色模式
- **GIVEN** 用户首次访问网站（localStorage 无主题记录）
- **WHEN** 页面加载时
- **THEN** 默认使用亮色模式

#### Scenario: 加载已保存的主题
- **GIVEN** 用户之前已切换过主题且 localStorage 有记录
- **WHEN** 页面加载时
- **THEN** 读取 localStorage 中的主题并应用

#### Scenario: 主题状态存储
- **GIVEN** 用户切换主题
- **WHEN** 主题状态更新时
- **THEN** 将当前主题（"light" 或 "dark"）保存到 localStorage 的 "theme" 键

---

### Requirement: DOM 主题属性同步
系统 SHALL 在主题切换时同步更新 DOM 元素（html 或 body）的 class 属性。

#### Scenario: 切换到暗色模式
- **GIVEN** 当前为亮色模式
- **WHEN** 用户切换到暗色模式
- **THEN** 在 html 元素上添加 "dark" class，移除则不添加

#### Scenario: 切换到亮色模式
- **GIVEN** 当前为暗色模式
- **WHEN** 用户切换到亮色模式
- **THEN** 在 html 元素上移除 "dark" class

#### Scenario: 页面刷新保持主题
- **GIVEN** 用户之前选择了暗色模式
- **WHEN** 用户刷新页面
- **THEN** 页面加载时立即应用暗色模式（避免闪烁）

---

### Requirement: 主题切换按钮交互
系统 SHALL 提供主题切换按钮，用户点击可切换明亮/暗色模式。

#### Scenario: 点击切换按钮
- **GIVEN** 当前为亮色模式
- **WHEN** 用户点击主题切换按钮
- **THEN** 主题切换为暗色模式，按钮图标/文字更新

#### Scenario: 再次点击切换回来
- **GIVEN** 当前为暗色模式
- **WHEN** 用户点击主题切换按钮
- **THEN** 主题切换为亮色模式，按钮图标/文字更新

---

### Requirement: 防止主题闪烁 (FOUC)
系统 SHALL 在页面加载前同步应用主题，避免用户看到闪烁。

#### Scenario: 首次加载暗色模式
- **GIVEN** localStorage 存储了 "dark" 主题
- **WHEN** HTML 文档开始解析时
- **THEN** 在 index.html 中通过内联 script 立即应用 "dark" class

#### Scenario: 无 localStorage 时
- **GIVEN** localStorage 无主题记录
- **WHEN** HTML 文档开始解析时
- **THEN** 应用默认亮色模式（不添加 dark class）

#### Scenario: 禁用 JavaScript 时
- **GIVEN** 用户浏览器禁用 JavaScript
- **WHEN** 页面加载时
- **THEN** 页面使用亮色模式显示（CSS 默认样式）