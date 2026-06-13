## Why

个人品牌站需要展示"关于我"区域，让访问者更全面地了解开发者的背景和经历。通过左侧照片、右侧个人简介和下方品牌标签的布局，提供一个专业且亲切的第一印象。

## What Changes

- 新增"关于我"区域，显示在项目展示区下方、联系区域上方
- 左侧布局：个人照片（使用placeholder，后续替换为真实照片）
- 右侧布局：3段个人简介文字
- 下方布局：品牌标签"联合国秘书会"
- 支持亮色/暗色模式
- 图片使用lazy loading优化性能
- 响应式布局：移动端照片上方，文字下方

## Capabilities

### New Capabilities

- **about-section**: 关于我区域组件，包含照片、个人简介、品牌标签
- **about-photo**: 个人照片展示组件
- **about-bio**: 个人简介文本组件
- **brand-tag**: 品牌标签组件

### Modified Capabilities

（无）

## Impact

- 新增 `src/components/AboutSection.tsx` 组件
- 修改 `src/App.tsx` 中的section布局顺序（Hero → Projects → About → Contact）

**Out-of-Scope（不开发）:**
- 联系我的表单功能
- 个人履历时间线
- 技能展示图表
- 博客/文章列表