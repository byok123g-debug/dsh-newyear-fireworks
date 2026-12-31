# 跨年烟花（dsh-newyear-fireworks）

DeepSeek Harness 插件：每年 1 月 1 日 00:00（本机时区）在 DSH 界面上方升起全屏暖金色烟花；约 26 秒后鲸鱼出场，把 `旧年（划掉）→ 新年` 写出来。总时长约 46 秒，自动收场。无声音、无旁白、无网络，纯 Canvas 自绘。

## 行为

- **整点触发**：本地时间走到 1 月 1 日 00:00:00 的那一刻（逐帧检测），整屏齐放；前 10 秒密集开场，到 28 秒前持续放。
- **错过补放**：如果跨年那一秒 DSH 没开着，只要当天再次打开页面，会补放一场；同一天只补一次。
- **开场烟花**：每 120ms 起一枚火箭，到顶炸开 64–110 粒子，暖金色板（#ffc24a / #ffd98a / #ff9a2e 等）。
- **收尾（鲸鱼写年份）**：约 26 秒起，画面下方出现 `2026`（当前年 - 1）→ 13 秒处一条金线从左划到右把旧年划掉 → 随后 `2027`（当前年）自左向右写出 → 鲸鱼（DS 的 fish logo，官方 path）从左侧滑入停在年份左边，落定后有一圈柔光呼吸。之后停留，约 18–20.2 秒淡出。
- **点击放一朵**：烟花演出之外，在画面任意处点一下鼠标，就在点击处升起一枚再炸开（每 200ms 限制一次）。
- **不挡操作**：整层 `pointer-events: none`，鼠标可直接穿透；点击只监听全局 `pointerdown`，不拦截事件。
- **HiDPI**：按 `devicePixelRatio`（最高 2×）缩放画布。
- **可卸载**：在「插件」页停用本插件并刷新页面即可，所有监听、动画帧在组件卸载时清理。

## 安装

**插件管理器（推荐）**：把本目录放到本机任意位置，在 DSH 桌面端 **插件 → 从目录安装**，选择本目录；启用「跨年烟花」（rowId `newyear-fireworks`），刷新页面即生效。

**命令行 / 全局安装**（需要当前 DSH 版本支持 `install-bundle`）：

```bash
dsh plugin install-bundle <path-to-dsh-newyear-fireworks>
```

装好后重启或在插件页停用再启用一次即可让新版代码生效；DSH 版本要求见 `package.json` 的 `engines.dsh`（当前为 `^0.4.1-alpha.1`）。

> 本插件是社区作品，非 DeepSeek 官方出品。鲸鱼 logo 来自 DSH 自带的 `@deepseek-ai/dsh-client-ui-primitives`，见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。

## 开发预览

不想等到零点：在浏览器控制台执行

```js
localStorage.setItem('newyear-fireworks:preview', '1')
```

然后刷新 DSH 页面，会立刻放一场。测完执行 `localStorage.removeItem('newyear-fireworks:preview')`。

## 测试

- `node test-midnight.mjs`：时间判断逻辑 9/9（跨年那一秒、前后一秒、1 月 1 日补放、跨年 00:00:00 不误判）。
- `node test-smoke.mjs`：无头加载 client.js，验证注册到 `shell.overlay`（id `newyear-fireworks`，order 90）、组件渲染出全屏 canvas、跨年时刻连跑 120 帧不抛错、推进到收尾窗口确认 2026/2027 被绘制、卸载清理正常。

## 文件

| 文件 | 作用 |
|---|---|
| `package.json` | bundle 清单：`dsh.bundle.patch` + `dsh.client`（platform web，immediately） |
| `cordis.patch.yml` | 插入 `newyear-fireworks` 行 |
| `index.js` | Host 侧空实现 |
| `client.js` | 浏览器侧：`shell.overlay` 槽位里渲染全屏 `<canvas>`，含调度、粒子、点击交互与收尾场景 |
| `locale/*.json` | 插件页标题与描述（zh-CN / en） |
| `docs/DETAIL.md` | 插件详情页文档 |
| `icon.svg` | 暖金八芒烟花图标 |
| `test-midnight.mjs` | 跨年时刻判断单测 |
| `test-smoke.mjs` | 无头加载 client.js 冒烟 |
| `LICENSE` | MIT 许可 |
| `THIRD-PARTY-NOTICES.md` | 第三方素材与许可 |

## 性能（v1.1.1）

- 空闲时不重绘：没在放烟花也没有收尾场景时，动画循环只做时间判断（约 10Hz），不再每帧对全屏 canvas 做 destination-out/clear。
- 放烟花时限制 ~30fps，画布 DPR 上限 1.25。
- 粒子池软上限 340 / 硬上限 420（原来是 1600）；每 420ms 才起一波（原来 120ms 起三枚）；烟花升空同时最多 6 枚。
- 粒子不再逐个用 `shadowBlur`（全屏几百次模糊描边是最贵的开销），改成「光晕 + 亮核」两遍实心圆叠亮，观感接近、开销小得多。

## 验证范围

已安装并激活（`plugin_manager install_bundle` → `applied`，停用再启用让新版生效）。实际画面冒烟由 `test-smoke.mjs` 覆盖；真实屏幕上的烟花与收尾画面未在本会话内截图验证。

## 许可

MIT © byok123g-debug。第三方素材（DeepSeek whale logo 等）许可与声明见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。
