## ADDED Requirements

### Requirement: 固定顶部导航栏
导航栏 SHALL 固定在页面顶部，在用户滚动页面时始终保持可见。

#### Scenario: 导航栏固定定位
- **GIVEN** 用户打开网站
- **WHEN** 页面加载完成
- **THEN** 导航栏固定在视口顶部，不随页面滚动消失

#### Scenario: 页面滚动时导航栏保持可见
- **GIVEN** 导航栏已固定在顶部
- **WHEN** 用户向下滚动页面
- **THEN** 导航栏始终保持在视口顶部可见位置

---

### Requirement: 导航栏左侧区域
导航栏左侧 SHALL 显示个人 Logo 或名字，点击后可以返回首页。

#### Scenario: 点击左侧Logo或名字
- **GIVEN** 用户在页面的任何位置
- **WHEN** 点击导航栏左侧的 Logo 或名字
- **THEN** 页面平滑滚动到首页（#hero）

---

### Requirement: 导航栏右侧链接
导航栏右侧 SHALL 包含三个导航链接：首页、项目、联系我。

#### Scenario: 显示导航链接
- **GIVEN** 导航栏已渲染
- **WHEN** 页面加载完成
- **THEN** 导航栏右侧显示"首页"、"项目"、"联系我"三个链接

#### Scenario: 导航链接对应section
- **GIVEN** 导航栏已渲染
- **WHEN** 各链接渲染时
- **THEN** "首页"对应 #hero，"项目"对应 #projects，"联系我"对应 #contact

---

### Requirement: 导航栏主题支持
导航栏 SHALL 支持亮色模式和暗色模式。

#### Scenario: 亮色模式导航栏
- **GIVEN** 当前为亮色模式
- **WHEN** 导航栏渲染时
- **THEN** 导航栏使用浅色背景和深色文字

#### Scenario: 暗色模式导航栏
- **GIVEN** 当前为暗色模式
- **WHEN** 导航栏渲染时
- **THEN** 导航栏使用深色背景和浅色文字

---

### Requirement: 导航栏无障碍
导航栏 SHALL 支持键盘导航和屏幕阅读器。

#### Scenario: 键盘导航
- **GIVEN** 用户使用 Tab 键导航
- **WHEN** 焦点移动到导航链接时
- **THEN** 链接应有可见的焦点样式

#### Scenario: 屏幕阅读器
- **GIVEN** 屏幕阅读器读取页面
- **WHEN** 导航栏渲染时
- **THEN** 导航区域应有语义化标签（如 nav 元素）