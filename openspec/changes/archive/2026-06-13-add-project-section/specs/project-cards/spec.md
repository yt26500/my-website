## ADDED Requirements

### Requirement: 项目卡片内容
每个项目卡片 SHALL 包含项目截图、项目名称、项目简介和 GitHub 链接。

#### Scenario: 项目卡片渲染
- **GIVEN** 项目数据已提供
- **WHEN** 项目卡片渲染时
- **THEN** 卡片显示截图（顶部）、名称、简介和 GitHub 链接

#### Scenario: 项目截图
- **GIVEN** 项目卡片渲染
- **WHEN** 截图图片加载时
- **THEN** 图片使用 lazy loading 优化性能

#### Scenario: GitHub 链接
- **GIVEN** 项目卡片已渲染
- **WHEN** GitHub 链接显示时
- **THEN** 链接打开在新窗口（target="_blank"）

---

### Requirement: 项目卡片数量
项目展示区 SHALL 至少显示 4 个项目卡片。

#### Scenario: 最少项目数
- **GIVEN** 项目数据包含 4 个或更多项目
- **WHEN** 页面渲染时
- **THEN** 至少显示 4 个项目卡片

#### Scenario: 项目数据不足
- **GIVEN** 项目数据少于 4 个
- **WHEN** 页面渲染时
- **THEN** 显示所有可用项目，不报错

---

### Requirement: 项目卡片主题支持
项目卡片 SHALL 支持亮色和暗色模式。

#### Scenario: 亮色模式卡片
- **GIVEN** 当前为亮色模式
- **WHEN** 项目卡片渲染时
- **THEN** 卡片使用浅色背景和深色文字

#### Scenario: 暗色模式卡片
- **GIVEN** 当前为暗色模式
- **WHEN** 项目卡片渲染时
- **THEN** 卡片使用深色背景和浅色文字