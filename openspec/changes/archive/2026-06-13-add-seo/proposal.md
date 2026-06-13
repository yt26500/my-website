## Why

个人品牌站需要SEO基础优化，以便搜索引擎能够正确索引网站内容，提升在搜索结果中的可见性。添加meta标签和robots.txt是网站上线前的必要步骤。

## What Changes

- 设置HTML的title标签
- 设置HTML的meta description标签
- 添加Open Graph社交标签（og:title, og:description, og:image）
- 添加Twitter Card社交标签
- 添加canonical URL
- 创建robots.txt，允许Google爬虫索引
- 添加sitemap.xml引用（预留）

## Capabilities

### New Capabilities

- **seo-meta-tags**: SEO meta标签组件（title, description, canonical）
- **social-meta-tags**: 社交媒体Open Graph和Twitter Card标签
- **robots-txt**: robots.txt文件配置

### Modified Capabilities

- **index-html**: 修改index.html添加SEO和社交标签

## Impact

- 修改 `index.html` 添加meta标签
- 新增 `public/robots.txt` 文件
- 可能需要修改 `vite.config.ts` 配置base路径

**Out-of-Scope（不开发）:**
- 完整的sitemap.xml生成
- 结构化数据（JSON-LD）
- 站点地图提交到搜索引擎
- Google Analytics集成