# waydeck 官网与文档站

本仓库是 **waydeck 的官方网站与文档站**，线上地址：<https://waydeck-dev.github.io/>。

站点使用 Astro + Starlight 构建，内容以静态站点形式托管在 GitHub Pages。这里维护的是面向用户的产品说明、安装指南、特性文档与故障排查文档；waydeck 服务端源码位于 [`waydeck-dev/waydeck`](https://github.com/waydeck-dev/waydeck)。

## 内容语言

- 英文文档：`src/content/docs/`，为默认语言，路由根目录为 `/`。
- 中文文档：`src/content/docs/zh-cn/`，路由前缀为 `/zh-cn/`。

新增或修改页面时，应同时维护中英文版本，并保持标题、结构、特性描述和截图一致。侧边栏与站点标题在 `astro.config.mjs` 中配置。

## 项目结构

```text
.
├── src/
│   ├── assets/                  # 文档配图、Logo 等经过 Astro 处理的图片
│   ├── content/
│   │   ├── docs/                # 英文文档（默认语言）
│   │   │   ├── index.mdx        # 英文首页
│   │   │   ├── features/        # 特性与架构
│   │   │   ├── guides/          # 安装、配对、应用插件与使用场景
│   │   │   │   └── scenarios/   # Steam、Lutris、KDE 桌面、当前桌面
│   │   │   ├── reference/       # CLI、端口与目录
│   │   │   └── troubleshooting/ # 常见问题、权限端口、调度策略
│   │   └── zh-cn/               # 中文文档，与英文目录一一对应
│   ├── styles/custom.css        # 站点样式
│   └── content.config.ts        # Starlight 文档集合配置
├── public/                      # 直接复制到站点根目录的静态文件
├── astro.config.mjs             # 站点、多语言、侧边栏与编辑链接配置
├── package.json
└── .github/workflows/deploy.yml # GitHub Pages 构建与发布流程
```

## 本地开发

Astro 要求 Node.js `>=22.23.4`。当前环境中的系统 Node 版本较低，可使用本机 fnm 安装的 Node：

```bash
export PATH="$HOME/.local/share/fnm/node-versions/v24.13.0/installation/bin:$PATH"
cd /home/hao/projects/waydeck-dev/waydeck-dev.github.io
node --version
npm ci
```

按仓库约定使用后台模式启动开发服务器：

```bash
npx astro dev --background
npx astro dev status
npx astro dev logs
```

启动后访问：

- 英文首页：<http://localhost:4321/>
- 中文首页：<http://localhost:4321/zh-cn/>

停止后台服务：

```bash
npx astro dev stop
```

也可以前台启动，方便临时查看：

```bash
npx astro dev
```

按 `Ctrl+C` 停止。

## 构建与预览

```bash
npm run build
npm run preview
```

`npm run build` 会生成静态站点到 `dist/`。`dist/` 是构建产物，已加入 `.gitignore`，不要手动提交。

## 添加或修改文档

- 文档文件使用 `.md` 或 `.mdx`，放在 `src/content/docs/` 对应目录下；文件路径决定页面路由。
- 场景说明放在 `guides/scenarios/`，常见问题排查放在 `troubleshooting/`，两者都需要在中英文目录同步维护。
- 新增页面后，在 `astro.config.mjs` 的 `sidebar` 中添加导航项，并补齐 `translations` 中的中文标签。
- 图片放在 `src/assets/`，在 Markdown/MDX 中通过相对路径导入；favicon 等无需处理的静态文件放在 `public/`。
- 文档内容必须与 waydeck 当前实现一致，不要写入尚未实现或验证过的功能。
- 更多开发约定见 [`AGENTS.md`](./AGENTS.md)。

## 发布

`main` 分支发生推送或工作流被手动触发时，`.github/workflows/deploy.yml` 会自动执行：

1. 检出本仓库；
2. 安装依赖并运行 `npm run build`；
3. 将 `dist/` 上传为 GitHub Pages 产物；
4. 部署到 <https://waydeck-dev.github.io/>。

页面上的“编辑此页”链接指向本仓库，方便直接修正文档。

## 相关链接

- [waydeck 服务端仓库](https://github.com/waydeck-dev/waydeck)
- [waydeck 官网](https://waydeck-dev.github.io/)
- [Astro 文档](https://docs.astro.build/)
- [Starlight 文档](https://starlight.astro.build/)
