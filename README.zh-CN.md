<p align="center">
  <img src="public/brand/logo.png" width="84" alt="IdeasGlow Studio Logo" />
</p>

<h1 align="center">IdeasGlow Studio</h1>

<p align="center">
  <strong>面向 AI 视频生成、短剧创作、无限画布与 3D 预导演台的开源前端工作台。</strong>
</p>

<p align="center">
  <a href="https://ideasglow.ai?utm_source=github&utm_medium=readme_zh&utm_campaign=studio_oss"><strong>🚀 在线体验 IdeasGlow 完整版</strong></a> ·
  <a href="#交流社区">💬 交流社区</a> ·
  <a href="#本地运行">本地运行</a> ·
  <a href="docs/architecture.md">架构与接口说明</a> ·
  <a href="README.md">English</a>
</p>

---

## 交流社区

欢迎加入 **IdeasGlow** 创作者与开发者社群，交流 AI 视频与短剧工作流、反馈需求与获取最新动态：

- **Discord**：[discord.gg/wHpFg62zy](https://discord.gg/wHpFg62zy)
- **Telegram**：[t.me/IdeasGlow](https://t.me/IdeasGlow)
- **WhatsApp**：[加入 WhatsApp 群组](https://chat.whatsapp.com/INTUsjMFxW8EojKo6CNANd?mode=gi_t)

---

## 项目简介

**IdeasGlow Studio** 是面向 AI 影视与商业视频团队的模块化前端工作台（React + TypeScript + Vite），将四大创作环节整合于同一黑曜石影院深色界面中：

- **无限画布（Infinite Canvas）**：自由编排剧本、角色参考、分镜首尾帧、视频生成与音轨节点，支持缩放拖拽与连线预览。
- **短剧与项目工作区（Drama Workspace）**：统一管理项目设定集、角色一致性资产、分集剧本与结构化分镜表。
- **3D 预导演台（3D Previs Director）**：实时调整机位角度、焦段（24mm–85mm）、画幅（16:9 / 9:16 / 2.39:1）与运镜轨迹，自动输出结构化电影运镜提示词。
- **浏览器端本地多媒体架构（Local Media Lab）**：面向浏览器 WASM 视频拼接（FFmpeg）、人脸框检测（MediaPipe）与深度图估计（ONNX WASM）的前端架构规范。

> **关于本开源预览仓**：本仓库仅公开纯前端工作台与本地示例数据，无需登录或 API Key 即可运行体验界面。完整的云端视频生成模型、企业级算力调度、云端素材库与团队协作，请直接访问 **[ideasglow.ai](https://ideasglow.ai?utm_source=github&utm_medium=readme_zh&utm_campaign=studio_oss)**。

---

## 本地开源预览版 vs. IdeasGlow 线上完整版

| 核心能力 | 本地开源预览版（本仓库） | IdeasGlow 线上平台（[ideasglow.ai](https://ideasglow.ai?utm_source=github&utm_medium=readme_zh&utm_campaign=studio_oss)） |
| :--- | :---: | :---: |
| 无限画布交互与节点连线 | ✅ 包含（本地示例数据） | ✅ 云端实时保存与多人协作 |
| 短剧项目与分镜表工作区 | ✅ 包含（本地示例数据） | ✅ 多集项目管理与角色一致性库 |
| 3D 预导演台取景与运镜提示词 | ✅ 包含 | ✅ 完整 3D 预演导出与视频联动 |
| 多模型 AI 视频 / 图像生成 | ❌ 需自行接入后端 | ✅ 开箱即用企业级视频生成算力 |
| 云端素材库与权限管理 | ❌ 需自行接入后端 | ✅ 完整支持 |

---

## 本地运行

环境要求：**Node.js 20+**（或 **Bun 1.2+**）：

```bash
git clone https://github.com/ideasglow/ideasglow-studio.git
cd ideasglow-studio
npm install
npm run dev
```

浏览器打开 **http://127.0.0.1:5173** 即可预览，无需账号或任何密钥。

执行安全脱敏审计与生产构建：

```bash
npm run audit:public
npm run build
npm run preview
```

---

## 接入自有后端

请参考 [docs/architecture.md](docs/architecture.md) 了解项目 CRUD、画布快照保存、对象存储直传签名及异步 AI 生成任务的接口约定。所有模型供应商密钥请务必保存在服务端。

## 开源协议

本项目基于 [MIT License](LICENSE) 开源。
