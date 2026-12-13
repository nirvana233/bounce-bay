# 蹦蹦岛 · Bounce Bay

[**在线开跑**](https://bounce-bay-party.nirvana23333.chatgpt.site/)　·　[挑战 29.81 秒的影子](https://bounce-bay-party.nirvana23333.chatgpt.site/#bb1.AAAAAAcG_Y_ZBu9u3zDvTI_SHY_ZGd8I3wbvvwHvWd8D3zHp3wDfVY_gCo_ZFO_KAd8I7zbfPN8t2e8zj9IUj9kW3w_fJuvfNxlUUfY)　·　[视频下载](#录屏和下载)　·　[操作指南](#操作)　·　[本地构建](#运行和构建)

[![蹦蹦岛实录剪辑，点击进入游戏](docs/preview.gif)](https://bounce-bay-party.nirvana23333.chatgpt.site/)

踩上弹跳板，飞越晚霞下的浮岛，最后在极光下争夺星币。约朋友一起玩时，在大厅点「好友房」，把房间码、二维码或链接发给对方，就能用手机和电脑同场竞速。

**游戏预告**　[横版 36 秒](dist/client/assets/bounce-bay.mp4) · [竖版 18 秒](dist/client/assets/bounce-bay-portrait.mp4) · [好友篇 15 秒](docs/friends.mp4)

在游戏大厅点左下角的实机预告即可播放横版或竖版。仓库中的视频如未自动播放，可以点开文件下载观看。

可在电脑、平板和手机上玩的原创海岛竞速游戏。3D 场景使用 Three.js 和 WebGL 2。浏览器无法创建 WebGL 2 上下文时，游戏会改用 Canvas 2D、预渲染角色和相同的实时物理模拟。

## 开始游戏

[打开公开游戏](https://bounce-bay-party.nirvana23333.chatgpt.site/) 即可游玩。大厅可拖动角色，点击角色可让它转圈和挥手。点右下角的玩法卡切换模式，点左下角的实机预告播放宣传片。横屏播放 36 秒版，竖屏播放 18 秒版。

| 玩法 | 规则 |
| --- | --- |
| 经典派对 | 与 11 名电脑选手闯三轮。晴浪冲刺前 8 名、晚霞飞跃前 4 名晋级。决赛在极光星环争夺冠军。 |
| 计时挑战 | 首跑有领跑员带路，之后追逐自己的最佳影子。存档点显示分段用时差。通关后可分享影子挑战链接。 |
| 星环对决 | 直接进入 35 秒决赛。躲过转杆和光波，落水丢一颗心，按剩余生命和收集的星币排名。 |
| 好友房 | 点大厅右侧的好友房，创建房间，再让朋友扫码、打开邀请链接或输入 7 位房间码加入。支持 2–4 人各用一台设备，在同一赛道上比冲线用时，同一帧冲线并列。全员结算后，房主能换赛道邀请再赛。 |
| 同屏双人 | 两名玩家共用一副键盘，分屏比赛。第一人冲线后，另一人还有 15 秒完成赛程。 |

## 操作

| 设备 | 移动 | 跳跃与二段跳 | 翻滚冲刺 |
| --- | --- | --- | --- |
| 手机 | 左侧摇杆 | 右侧黄色按钮 | 蓝色闪电按钮 |
| 电脑 | WASD 或方向键 | 空格 | Shift |
| 同屏 P1 | WASD | 空格 | 左 Shift |
| 同屏 P2 | 方向键 | 回车 | 右 Shift |
| 标准手柄 | 左摇杆 | A | B |

比赛中按 Esc 或 P，或点右上角的暂停按钮。青色箭头能加速，橙色跳板能弹射。冲刺冷却 3 秒。空中可以再跳一次。起跳后的分段圆环指向预计落点，靠近平台边缘时会变成橙色。方向、追加起跳、冲刺或其他选手的碰撞都可能改变落点。可在设置和暂停页关闭落点提示。

画质有自动、流畅、高清、精致四档。桌面自动档和手动精致档启用动态投影，自动档会根据帧率调整渲染分辨率。手机默认采用较轻的阴影效果，性能充足时可在设置中切到精致。设置还可切换键盘或触控提示、音乐、音效、计时赛领跑影子和减少镜头晃动。接受好友影子链接时会显示对方的跑法。

本机记录包括昵称、星币、装扮、经验、战绩与最佳跑法，保存在当前浏览器。清除网站数据会清除进度。影子链接只携带关卡、装扮、种子、帧数、输入和校验值。好友的浏览器会重新模拟整场并校验结果。不会将玩家昵称写入挑战链接。

好友房开赛时由服务器给出统一的出发时间和地图种子。本机模拟移动和机关，网络同步其他玩家的位置和冲线时间。好友之间可穿过彼此，比赛中打开菜单仍会计时。房间只同步玩家编号、装扮、状态和成绩，不上传昵称。服务器记录是临时的，房间最长存活 20 分钟。到期后不可加入，后续请求会分批清理过期记录。请只把邀请链接分享给想邀请的人。等待时误刷新，可在原标签页点“返回房间”恢复席位。结算后房主点“再比一局”选择下一条赛道并发出邀请，其他人保留成绩页即可接收。超过 60 秒可手动查看邀请。只有点了“加入下一局”的人会占用新房名额，已离开成绩页的人也能用新邀请码加入。房间状态与成绩用于朋友间的休闲比赛，服务器没有对每条路线做完整的物理回放。

## 录屏和下载

| 视频与文件 | 内容 | 下载 |
| --- | --- | ---: |
| [横版宣传片](https://github.com/nirvana233/bounce-bay/blob/media/BounceBay-36s-1080p60.mp4) | 36 秒 · 1920 × 1080 · 60 fps | [↓ 83.6 MB](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/BounceBay-36s-1080p60.mp4) |
| [竖版宣传片](https://github.com/nirvana233/bounce-bay/blob/media/BounceBay-18s-1080p60.mp4) | 18 秒 · 1080 × 1920 · 60 fps | [↓ 40.1 MB](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/BounceBay-18s-1080p60.mp4) |
| [好友篇](https://github.com/nirvana233/bounce-bay/blob/media/BounceBay-Friends-15s.mp4) | 15 秒 · 1920 × 1080 · 好友房、同屏双人、影子挑战 | [↓ 33.9 MB](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/BounceBay-Friends-15s.mp4) |
| [完整单局](https://github.com/nirvana233/bounce-bay/blob/media/BounceBay-FullRace.mp4) | 39.8 秒 · 从倒数到结算的连续游戏画面 | [↓ 69.8 MB](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/BounceBay-FullRace.mp4) |
| [3D 原声录屏](https://github.com/nirvana233/bounce-bay/blob/media/BounceBay-Live-3D.mp4) | 晴浪冲刺 · 29.81 秒完赛 · 960 × 540 | [↓ 26.2 MB](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/BounceBay-Live-3D.mp4) |
| [兼容版原声录屏](https://github.com/nirvana233/bounce-bay/blob/media/BounceBay-Live-Lite.mp4) | 晴浪冲刺 · 29.78 秒完赛 · 1280 × 720 | [↓ 43.8 MB](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/BounceBay-Live-Lite.mp4) |
| [离线 H5](https://github.com/nirvana233/bounce-bay/blob/media/BounceBay.html) | 下载后用浏览器打开，支持本地玩法与横竖两条预告 | [↓ 34.8 MB](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/BounceBay.html) |
| [宣传素材包](https://github.com/nirvana233/bounce-bay/blob/media/BounceBay-Media.zip) | 含三支轻量预告、海报、游戏截图、挑战卡和文案 | [↓ 45.4 MB](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/BounceBay-Media.zip) |
| [影子挑战卡](https://github.com/nirvana233/bounce-bay/blob/media/BounceBay-Challenges.pdf) | PDF 共 3 页，点击第 3 页二维码可挑战录屏中的路线 | [↓ 5.2 MB](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/BounceBay-Challenges.pdf) |

[校验清单](https://github.com/nirvana233/bounce-bay/raw/refs/heads/media/SHA256SUMS.txt) · [更多录制说明](https://github.com/nirvana233/bounce-bay/tree/media#录制说明)

原声录屏保留浏览器实际运行时的画面和声音。角色由脚本操作，宣传片经过剪辑和配乐。好友篇用本地服务演示四人同场。视频的帧率仅表示文件规格。

只需要项目源码和运行资源时，可执行以下命令跳过独立的高清媒体分支。

```sh
git clone --branch main --single-branch https://github.com/nirvana233/bounce-bay.git
cd bounce-bay
```

## 运行和构建

推荐 Node.js 22.13 或更高版本。`dist/client/` 中已有网页、样式、字体、音频和美术资源。构建会更新浏览器脚本、服务端入口与迁移副本。

```sh
npm ci
npm run build
npm test
node single.mjs BounceBay.html
```

单文件版提供本地玩法，不启用好友房。它将图片、字体、游戏代码、音乐和实机宣传片嵌入 HTML，无需外部 CDN。可在支持本地 HTML 和 JavaScript 的浏览器内使用。在限制本机文件的手机应用内，建议直接打开公开网页。

## 自行部署

- 完整版本需要支持 Fetch 的 Worker、D1 绑定 `DB` 和 `dist/client/` 静态资源。Worker 入口为 `dist/server/index.js`，可通过静态绑定 `ASSETS` 提供文件。将 `POST /api/party` 交给 Worker 处理。首次部署前按顺序应用 `drizzle/` 中的 SQL。Sites 版会在部署时自动应用。
- 仅提供静态文件时，将 `dist/client/index.html` 中的 `data-rooms="yes"` 改为 `data-rooms="no"`，通过 HTTPS 提供 `dist/client/`。若改用其他域名，请同步修改预览图和 `src/app.js` 的离线挑战链接默认地址。
- 分享的代码包省去原站点的部署身份。重新通过 Sites 发布时使用自己的项目配置，在 `.openai/hosting.json` 声明该项目的 `project_id` 与 `"d1": "DB"`。不要加入 `static` 字段。
- 四组测试覆盖玩法、影子回放、好友房服务与再赛、联网展示、落点预测及入口分发。随机种子和玩家输入相同时可重复运行。

## 项目结构

- `src/sim.js` 和 `src/maps.js` 以 60 Hz 固定步长模拟移动、碰撞、地图和电脑选手。
- `src/race.js`、`src/lobby.js`、`src/mascot.js`、`src/art.js` 构建角色、光照材质、镜头和动态特效。
- `src/world*.js` 和 `src/track*.js` 绘制海面、天空、机关和赛道。`src/lite.js` 提供兼容渲染。
- `src/app.js`、`input.js`、`hud.js` 和 `panels.js` 管理界面和比赛流程。`src/audio.js` 管理 Web Audio 和音乐切换。
- `src/replay.js` 编解码可重复验证的计时赛输入。`src/coaches.js` 是两条按相同规则录制的首跑引导路线。物理规则发生不兼容变化时须升级回放版本并重新录制示范。
- `src/sunlight.js` 为角色和机关生成动态阴影。`src/landing.js` 预测落点，`src/landing-ring.js` 绘制落点指示。
- `src/rooms.js` 处理好友房界面，`src/remote.js` 平滑还原其他选手的移动。`server.mjs` 负责临时房间和状态同步。
- `dist/client/licenses/` 包含 Three.js、qrcode-generator、Lilita One、Noto Sans SC 的许可说明。游戏模型、音乐、动效和地图均为本项目制作。大厅背景、标题和部分图标使用生成式美术，比赛场景为浏览器实时渲染。
