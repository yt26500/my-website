## ADDED Requirements

### Requirement: 关于我区域布局
关于我区域 SHALL 包含左侧照片、右侧个人简介和下方品牌标签。

#### Scenario: 桌面端布局
- **GIVEN** 页面在桌面端显示（宽度 >= 768px）
- **WHEN** 关于我区域渲染时
- **THEN** 左侧显示照片，右侧显示个人简介，下方显示品牌标签

#### Scenario: 移动端布局
- **GIVEN** 页面在移动端显示（宽度 < 768px）
- **WHEN** 关于我区域渲染时
- **THEN** 照片显示在文字上方，垂直布局

---

### Requirement: 关于我区域主题支持
关于我区域 SHALL 支持亮色和暗色模式。

#### Scenario: 亮色模式
- **GIVEN** 当前为亮色模式
- **WHEN** 关于我区域渲染时
- **THEN** 区域使用浅色背景和深色文字

#### Scenario: 暗色模式
- **GIVEN** 当前为暗色模式
- **WHEN** 关于我区域渲染时
- **THEN** 区域使用深色背景和浅色文字