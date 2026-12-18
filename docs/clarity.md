# Clarity 设计与接入

[界面预览](clarity.png)

在 web 目录启动 `npm run dev`。工坊首页使用 Ctrl + K 或 ⌘ + K，输入 Clarity 并回车。也可以直接进入 `/?guide=clarity`。在交互示例里输入「主题」或 theme，再按回车。组件可独立接入，见[示例代码](../web/COMPONENTS.md#clarity)。

## 设计参考与实际采用

| 参考 | 本次实现 | 依赖边界 |
| --- | --- | --- |
| [Scalar API Reference](https://scalar.com/products/api-references/integrations/html-js) | 根据 Lilyco 文档页的阅读方式划分导航、内容与辅助信息。小屏转换为单列，入口换行 | 无需 OpenAPI 或 Scalar 运行时 |
| [Linear 上下文菜单](https://linear.app/changelog/2019-10-07-contextual-command-menu) | 根据当前主题、语言生成可执行的下一步操作，业务层传入当前可用命令 | 由宿主控制权限和状态 |
| [Raycast 别名](https://manual.raycast.com/command-aliases-and-hotkeys) | 通过 keywords 将中英文关键词指向同一个命令，支持可选的最近使用列表 | 仅保存最多三个命令 ID |
| [shadcn/ui Command](https://ui.shadcn.com/docs/components/command) | 引入 MIT 许可的 [cmdk](https://github.com/pacocoursey/cmdk) 1.1.1，复用过滤、键盘移动、选项语义 | 外层用原生 dialog，样式由 Clarity 提供 |
| [Vercel Geist Command Menu](https://vercel.com/geist/command-menu) | 采用紧凑分组、键帽提示与独立选择状态 | 仅借鉴交互 |
| [VS Code 命令机制](https://code.visualstudio.com/api/extension-guides/command) | 用稳定 ID 关联本地回调，入口与搜索共用命令定义 | 不执行服务端传入的脚本 |

## 接入原则

- 页面只挂载一个启用快捷键的 CommandPalette。其他入口可用 CommandMenu 或设置 shortcut 为 false。焦点位于文本编辑区、中文输入法正在组词或其他模态对话框打开时，不抢占快捷键。
- 每条命令使用唯一、固定、无敏感信息的 ID。historyKey 默认关闭，启用后由宿主按应用及账户隔离。不要保存搜索文本、用户资料或令牌。切换账户时更换键值。
- 对接 Lilyco CommandItem 时，将 action 映射成本地允许的操作，使用 label 和 hint 作为显示文本。没有权限的命令应从传入列表移除。执行端仍须授权，支付、删除等操作应进入相应确认流程。
- 提供中文、英文和自定义 labels。默认浅色，可传 mode="dark"。页面布局与命令组件样式均从 clarity.css 引入，不依赖宿主扫描 Tailwind 类。
- 运行 `npm run check:showcase` 验证打包声明、示例、快捷键、键盘选择、焦点恢复、输入保护、最近命令、中英文和四个断点。
