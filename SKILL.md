---
name: mirabox-plugin-builder
description: 使用 mirabox-plugin-sdk 为 StreamDock 和 MiraBox Craft 创建、修改、打包或调试插件。支持 Node.js、Web 和 C++ 后端、属性检查器、按键、旋钮、Control Bar、Card 与 Craft 副屏。
metadata:
  version: "4.1.1"
---

# MiraBox 插件开发

## 先确认项目和目标

- 新建插件时读[创建流程](references/workflows/create.md)。默认用 `npm install mirabox-plugin-sdk` 安装 SDK，npm 无法获取所需版本时再从 GitHub 安装。使用已安装版本的 `copy-template` 生成项目。
- 修改已有项目时保留原有结构和依赖。先从本技能目录运行 `node scripts/inspect-project.mjs "<项目目录>"`。已安装支持 inspect 的 SDK 时也可在项目内运行 `npx --no-install mirabox-plugin-sdk inspect .`。只做检查无需安装依赖。
- 可追加 `--platform win32` 或 `--platform darwin`，宿主明确时追加 `--craft` 或 `--streamdock`。核对 `sdk.version`、`backend`、`codePath`、`entries`、`actions` 和 `warnings`。目录后缀只是宿主提示，`host: null` 时保留双宿主能力。旧项目检测失败时检查实际 manifest、源码入口和构建脚本。
- 优先使用当前项目安装的 SDK。接口签名查 `node_modules/mirabox-plugin-sdk/` 下的类型声明或 C++ 头文件，协议查 `docs/`，可运行范例查 `template/` 和可用的 `examples/`。源码仓库中这些路径相对 SDK 根目录。不要用新版示例推断旧版能力。

## 按任务选读

只读当前任务涉及的行。跨宿主功能先核对[能力差异](references/hosts/compatibility.md)。

| 任务 | 参考 |
| --- | --- |
| 确定插件、Action 和属性检查器（PI）的边界 | [架构](references/core/architecture.md) · [manifest](references/core/manifest.md) |
| 实例创建、隐藏、移除和资源释放 | [生命周期](references/core/lifecycle.md) |
| 保存配置或与 PI 通信 | [设置](references/core/settings.md) · [双向 RPC](references/core/rpc.md) |
| 查注册、WebSocket 事件、payload 字段、PI 路由及二进制帧 | [宿主协议速查](references/hosts/protocol.md) |
| 识别设备型号、处理硬件输入或副屏尺寸 | [StreamDock](references/hosts/streamdock.md) · [Craft](references/hosts/craft.md) |
| Node.js 或 Web 后端 | [TypeScript 共用约定](references/backends/typescript.md)，再选 [Node.js](references/backends/node.md) 或 [Web](references/backends/web.md) |
| 原生后端、跨平台构建、后台线程和帧所有权 | [C++](references/backends/cpp.md) |
| 出图、读取宿主文件 | [渲染](references/features/rendering.md) · [文件访问](references/features/file-access.md) |
| PI 表单、语言、子窗口、坐标和原生文件选择 | [PI](references/features/property-inspector.md) · [本地化](references/features/localization.md) · [子窗口](references/features/subwindows.md) · [QtWebChannel](references/features/qt-webchannel.md) |
| 打包安装、排障或验收 | [构建](references/workflows/build.md) · [诊断](references/workflows/debugging.md) · [虚拟宿主](references/workflows/virtual-host.md) · [交付检查](references/workflows/checklist.md) |

## 贯穿各后端的约定

1. 注册名对应 Action UUID 的最后一段。每个 `context` 是独立实例，异步回复和画面只能发回原实例。
2. 用 SDK 提供的宿主标识和 Action 类型做分支。尺寸、控制器原始字段和 Qt 桥状态都不能替代宿主识别。
3. Craft 在后端 `willAppear.payload` 读取型号 `deviceType` 和整屏尺寸 `deviceWidth`、`deviceHeight`。组件尺寸用 `settings.ActionGeometry`，由宿主根据输出图像回填。PI 改尺寸时向后端请求重绘。
4. 根据用户目标执行构建、安装和验证。交付时分别说明源码检查、虚拟宿主测试和真机验证的结果。
