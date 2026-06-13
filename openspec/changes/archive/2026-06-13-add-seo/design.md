## Context

当前个人品牌站的index.html只包含最基本的meta标签，缺少SEO优化和社交媒体分享支持。网站部署在GitHub Pages，base path为`/my-website/`。

## Goals / Non-Goals

**Goals:**
- 添加title和description meta标签
- 添加Open Graph社交标签
- 添加Twitter Card社交标签
- 添加canonical URL
- 创建robots.txt允许Google爬虫

**Non-Goals:**
- 完整sitemap.xml生成
- 结构化数据JSON-LD
- Google Analytics集成
- 站点地图提交

## Decisions

1. **Meta标签实现位置**: 直接在index.html中添加meta标签，简单直接。

2. **Base Path处理**: GitHub Pages部署路径为`/my-website/`，所有URL需要正确处理base path。

3. **默认值设计**: 使用占位符文本，便于后续替换为真实内容：
   - Site Name: "[Your Name] - Personal Website"
   - Description: "[Your Description]"

4. **robots.txt格式**:
   ```
   User-agent: *
   Allow: /
   
   User-agent: Googlebot
   Allow: /
   
   Sitemap: https://yourusername.github.io/my-website/sitemap.xml
   ```

5. **社交图片**: 使用placeholder图片URL，后续替换为真实图片。

## Risks / Trade-offs

- **风险**: placeholder内容不符合实际 → mitigation: 明确标记TODO注释，便于后续修改
- **trade-off**: 静态meta标签不如动态生成灵活，但实现简单且满足基本需求