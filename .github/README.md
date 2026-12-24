# mirabox-plugin-builder

用于 StreamDock 和 MiraBox Craft 插件的 Codex Skill。支持 Node.js、Web 和 C++ 后端，共用属性检查器。

将仓库克隆为 Codex 技能目录下的 `mirabox-plugin-builder` 文件夹，或解压 GitHub 的源码包并将包含 `SKILL.md` 的目录改为该名称。使用 `$mirabox-plugin-builder` 指定技能。

## 检查现有项目

在 Skill 根目录运行，脚本只读取 JSON 和检查文件，不执行插件代码。

```sh
node scripts/inspect-project.mjs /path/to/project --craft --platform darwin
```

## 创建插件

```sh
mkdir com.example.myplugin.sdPlugin
cd com.example.myplugin.sdPlugin
npm init -y
npm install mirabox-plugin-sdk
npx --no-install mirabox-plugin-sdk copy-template .
npm install
```

npm 无法获取所需版本时，可将 SDK 安装命令替换为 `npm install github:DongGuaBao/mirabox-plugin-sdk#v4.1.1`。

- [Skill 入口](../SKILL.md) · [创建与命名](../references/workflows/create.md) · [构建](../references/workflows/build.md) · [交付检查](../references/workflows/checklist.md)
- [SDK、模板与示例](https://github.com/DongGuaBao/mirabox-plugin-sdk)提供接口定义和协议矩阵。使用当前项目安装的版本核对签名。
- 在 Skill 仓库编辑 `references/` 中的指南。在 SDK 仓库执行 `npm run sync-docs` 同步到 `docs/guides/`，同时将模板的检测脚本同步到 Skill 的 `scripts/`。发布前使用 `npm run check:skills` 验证两侧内容。
