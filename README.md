# web

一个以简体中文为主的个人数字花园，使用 Next.js、MDX 和文件驱动内容系统构建。

## 开发

```bash
npm install
npm run dev
```

## 测试

```bash
npm test
```

## 构建

```bash
npm run build
```

## 第二阶段能力

- `/search`：本地搜索公开内容
- `/series/[slug]`：系列文章聚合与上一篇 / 下一篇导航
- `/rss.xml`：公开笔记和文章的 RSS 输出

## 第三阶段能力

- `NEXT_PUBLIC_SITE_URL`：配置真实站点 URL
- `npm run new:note -- --title "标题" --slug my-note`
- `npm run new:essay -- --title "标题" --slug my-essay`
- `npm run new:project -- --title "标题" --slug my-project`

## 内容目录

```text
content/
  notes/
  essays/
  projects/
  pages/
```
