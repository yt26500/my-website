## Context

当前个人品牌站已完成Hero Section、项目展示区和联系区域，但缺少"关于我"区域。访问者无法全面了解开发者的背景信息。

**现有组件:**
- `HeroSection.tsx` - 英雄区域
- `ProjectSection.tsx` - 项目展示区
- 现有placeholder联系区域

## Goals / Non-Goals

**Goals:**
- 在项目展示区下方、联系区域上方添加关于我区域
- 左侧：个人照片
- 右侧：3段个人简介
- 下方：品牌标签"联合国秘书会"
- 响应式布局（桌面端左右，移动端上下）
- 支持亮色/暗色模式

**Non-Goals:**
- 联系表单功能
- 技能图表
- 博客列表
- 个人履历时间线

## Decisions

1. **组件策略**: 将关于我区域作为单一组件 `AboutSection.tsx`，内部不拆分为子组件，保持简单。

2. **布局方案**: 使用Tailwind的flexbox实现左右布局，桌面端 `flex-row`，移动端 `flex-col`。使用 `md:` 前缀实现响应式断点。

3. **照片处理**: 使用placeholder图片（`https://placehold.co/400x500`），后续替换为真实照片。所有图片添加 `loading="lazy"` 属性。

4. **文字内容**: 使用静态数组定义3段简介，便于后续修改。品牌标签使用独立样式展示。

5. **暗色模式**: 使用Tailwind的 `dark:` 前缀为暗色模式定义专属样式。

## Risks / Trade-offs

- **风险**: placeholder照片不符合真实照片比例 → mitigation: 预设合理比例(4:5)，后续替换真实照片时保持比例
- **trade-off**: 静态文本不如CMS灵活，但实现简单且满足当前需求