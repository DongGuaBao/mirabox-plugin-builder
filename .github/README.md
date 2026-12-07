# mirabox-plugin-builder

用于开发 StreamDock 和 MiraBox Craft 插件的 Codex Skill。仓库包含开发约定、宿主事件参考，以及内置 SDK 2.3.0 的 Node / Web 模板。

将仓库克隆到 Codex 的 `skills/mirabox-plugin-builder` 目录，或从 Release 下载 ZIP 并将其中的 `mirabox-plugin-builder` 文件夹放入 `skills` 目录。安装后可在对话中用 `$mirabox-plugin-builder` 指定此 Skill。

> `references/` 和 `assets/plugin-template/` 以
> [mirabox-plugin-sdk](https://github.com/DongGuaBao/mirabox-plugin-sdk) 仓库为准：
> 文档来自其 `docs/`，模板来自 `npm run package:template` 的输出。
> 本仓库只保留 Skill 入口与分发所需的副本。

- [Skill 入口](../SKILL.md)
- [插件开发流程](../references/development-process.md)
- [MiraBox 插件 SDK（含模板与文档）](https://github.com/DongGuaBao/mirabox-plugin-sdk)
