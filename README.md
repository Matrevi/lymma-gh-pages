# Lymma · 现场 Demo 演示与产品简介站

BayHack 2026 **Lymma** 现场演示与产品简介静态站点，沿用零依赖纯静态 HTML + CSS + 原生 JavaScript 架构，直接通过 GitHub Pages 从 `main` 分支根目录发布，同时支持离线打开用于无网展台投屏。

- **主代码仓库（MIT 开源）**：https://gitee.com/huangyaozeng5201/lymma
- **演示站仓库**：https://github.com/Matrevi/lymma-gh-pages

## 页面结构

- `index.html`：产品简介主页 + 多分镜现场视频演示剧场 + Apple Watch / Vision 2D 骨架 / 墨驰小屋互动展示 + 工程实证与原创 13 枚成就徽章图鉴
- `theater.html`：独立「全屏投屏剧场模式」，专为上台路演与展台大屏设计，支持遥控器 / 键盘快捷键切换分镜与隐藏控件
- `assets/deck/Lymma-BayHack2026-Deck.pdf`：12 页 BayHack 2026 比赛路演 PDF
- `assets/videos/`：已接入主仓全部 13 段 H.264 实景视频，并预留 `main-demo.mp4` 主演示视频自动加载槽

## 替换 / 播放现场主视频（两种方式）

1. **永久写入仓库**：将完整演示视频命名为 `assets/videos/main-demo.mp4` 并推送至 `main`，页面会自动探测并设为 00 号默认首播。
2. **现场零上传直投**：打开 `index.html` 或 `theater.html`，点击「导入本地主视频」或直接将本机 `.mp4 / .mov / .webm` 文件拖入播放器，全程在浏览器离线内存播放。

## 投屏模式快捷键（`theater.html`）

| 快捷键 | 功能 |
|---|---|
| `Space` | 播放 / 暂停 |
| `←` / `→` | 上一段 / 下一段分镜 |
| `0`–`9` | 直达第 00–09 号分镜 |
| `A` | 开启 / 关闭全自动连播 |
| `L` | 开启 / 关闭单段循环 |
| `M` | 静音 / 取消静音 |
| `F` | 进入 / 退出全屏 |
| `H` | 隐藏 / 显示顶部与底部控件栏 |

## 本地预览

无需安装任何依赖，直接双击 `index.html` 或运行任意本地静态服务器即可：

```bash
python3 -m http.server 8080
```
