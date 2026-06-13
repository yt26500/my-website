## ADDED Requirements

### Requirement: 平滑滚动导航
点击导航链接 SHALL 平滑滚动到对应的 section，而不是立即跳转。

#### Scenario: 点击首页链接
- **GIVEN** 用户在页面的任意位置
- **WHEN** 用户点击导航栏中的"首页"链接
- **THEN** 页面平滑滚动到 #hero 区域

#### Scenario: 点击项目链接
- **GIVEN** 用户在页面的任意位置
- **WHEN** 用户点击导航栏中的"项目"链接
- **THEN** 页面平滑滚动到 #projects 区域

#### Scenario: 点击联系我链接
- **GIVEN** 用户在页面的任意位置
- **WHEN** 用户点击导航栏中的"联系我"链接
- **THEN** 页面平滑滚动到 #contact 区域

---

### Requirement: 目标 section 存在性处理
当目标 section 不存在时，导航点击应安全处理。

#### Scenario: 目标 section 不存在
- **GIVEN** 目标 section（如 #contact）不存在于页面中
- **WHEN** 用户点击对应的导航链接
- **THEN** 页面不发生跳转，无报错

#### Scenario: 快速连续点击
- **GIVEN** 用户快速连续点击不同的导航链接
- **WHEN** 第一次滚动尚未完成时
- **THEN** 每次点击都会重新触发滚动，以最后一次点击为准

---

### Requirement: 滚动行为配置
页面 SHALL 配置全局平滑滚动行为。

#### Scenario: 全局滚动行为
- **GIVEN** 用户打开网站
- **WHEN** 页面加载时
- **THEN** HTML 元素的 scroll-behavior 设置为 smooth（已在之前实现）

#### Scenario: prefers-reduced-motion 时禁用平滑滚动
- **GIVEN** 用户的操作系统设置了 prefers-reduced-motion: reduce
- **WHEN** 用户点击导航链接
- **THEN** 立即跳转到目标位置，不使用平滑滚动动画