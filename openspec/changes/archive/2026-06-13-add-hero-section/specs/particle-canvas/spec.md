## ADDED Requirements

### Requirement: Canvas 粒子动画渲染
系统 SHALL 使用 HTML5 Canvas 在 Hero 背景上绘制动态粒子动画，粒子应随机分布并缓慢移动。

#### Scenario: 粒子初始化
- **GIVEN** 页面加载完成
- **WHEN** ParticleCanvas 组件挂载
- **THEN** Canvas 上随机生成 50-100 个粒子，每个粒子具有随机位置、速度和大小

#### Scenario: 粒子持续动画
- **GIVEN** 粒子动画正在运行
- **WHEN** 每帧渲染时
- **THEN** 每个粒子按其速度方向移动，碰到边界时从对面边缘出现（环绕效果）

#### Scenario: 窗口大小变化
- **GIVEN** 粒子动画正在运行
- **WHEN** 用户调整浏览器窗口大小
- **THEN** Canvas 自动调整尺寸，粒子在新画布范围内继续动画

---

### Requirement: 粒子视觉样式
粒子 SHALL 具有半透明效果，在暗色和亮色模式下呈现不同颜色。

#### Scenario: 亮色模式粒子
- **GIVEN** 当前为亮色模式
- **WHEN** 粒子渲染时
- **THEN** 粒子颜色为深蓝色或蓝紫色（rgba(30, 64, 175, 0.3) 或类似），半透明不遮挡背景

#### Scenario: 暗色模式粒子
- **GIVEN** 当前为暗色模式
- **WHEN** 粒子渲染时
- **THEN** 粒子颜色为浅色（rgba(147, 197, 253, 0.5) 或类似），在深色背景上可见

#### Scenario: 粒子大小随机
- **GIVEN** 粒子初始化
- **WHEN** 粒子创建时
- **THEN** 每个粒子半径在 1-3px 之间随机，不宜过大影响性能

---

### Requirement: 粒子响应主题切换
系统 SHALL 在主题切换时更新粒子颜色，无需重新初始化粒子。

#### Scenario: 主题切换时粒子颜色更新
- **GIVEN** 粒子动画正在运行
- **WHEN** 用户切换主题
- **THEN** 粒子颜色立即更新为新主题对应的颜色

---

### Requirement: 性能优化
粒子动画 SHALL 使用 requestAnimationFrame，并支持在组件卸载时停止。

#### Scenario: 使用 requestAnimationFrame
- **GIVEN** 粒子动画运行
- **WHEN** 浏览器准备下一帧
- **THEN** 使用 requestAnimationFrame 驱动动画，而非 setInterval

#### Scenario: 组件卸载时停止动画
- **GIVEN** 粒子动画正在运行，用户导航到其他页面
- **WHEN** ParticleCanvas 组件卸载
- **THEN** 取消 requestAnimationFrame，释放 Canvas 上下文，防止内存泄漏

#### Scenario: 页面不可见时暂停
- **GIVEN** 粒子动画正在运行
- **WHEN** 用户切换到其他标签页（document.hidden 为 true）
- **THEN** 暂停粒子动画，节省 CPU