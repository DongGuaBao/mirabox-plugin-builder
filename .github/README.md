# mirabox-plugin-builder

用于开发 StreamDock 和 MiraBox Craft 插件的 Codex Skill。仓库包含开发约定与宿主事件参考；插件模板由 SDK 提供，技能内不再内置。

将仓库克隆到 Codex 的 `skills/mirabox-plugin-builder` 目录，或从 Release 下载 ZIP 并将其中的 `mirabox-plugin-builder` 文件夹放入 `skills` 目录。安装后可在对话中用 `$mirabox-plugin-builder` 指定此 Skill。

创建插件时：

```sh
mkdir com.example.myplugin.sdPlugin
cd com.example.myplugin.sdPlugin
npm init -y
npm install https://github.com/DongGuaBao/mirabox-plugin-sdk
npx mirabox-plugin-sdk copy-template .
npm install
```

> `references/` 是开发文档的正式来源；SDK 仓库的 `docs/` 由它同步生成
> （在 SDK 仓库执行 `npm run sync-docs`）。
> 模板的唯一源是 SDK 包里的 `template/`。

- [Skill 入口](../SKILL.md)
- [插件开发流程](../references/development-process.md)
- [MiraBox 插件 SDK（含模板与文档）](https://github.com/DongGuaBao/mirabox-plugin-sdk)
