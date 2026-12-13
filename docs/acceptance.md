# 验收测试：Side chat extras 下一批功能

- 状态：Draft（待实现后执行）
- 关联需求：[需求拆解](./requirements.md)
- 适用版本：DSH `0.2.3-alpha.4`、插件 `0.1.0`

## 1. 环境与前置

- DSH Web 或 Desktop，官方 `@deepseek-ai/dsh-client-ui-sidechat` 已启用，插件本仓库已安装；
- 至少一个已开始对话的主会话（有已存储的 turn，否则 fork 会被拒绝）；
- 一个可用的标题 provider（默认 first-prompt LLM）与可用模型；
- 浏览器/桌面调试工具可观察：`sessions.list` 的标题、侧聊 tab、网络/LLM 调用、console 日志。

## 2. 危险等级定义

| 等级 | 含义 | 放行要求 |
|---|---|---|
| **S1** | 数据/安全/系统级：错误改写用户数据、跨会话污染、无限调用/资源泄漏、输入丢失 | 必须全部通过，不允许存在 |
| **S2** | 核心功能不可用/作用对象错误：不能创建、编号错乱、自动标题不生效、命令或快捷键完全失效 | 必须通过 |
| **S3** | 降级/边界：重载、并发、provider 缺失、平台差异、注册冲突、降级行为 | 必须验证并记录，允许有明确降级的 S3 |
| **S4** | 体验/文案：图标、locales、快捷键参考显示、截断 | 交付前修复或不阻塞 |

## 3. 正向用例（Positive）

### P-F1 默认标题与自动标题

| ID | 前置/步骤 | 期望 | 验证方式 |
|---|---|---|---|
| P-F1-01 | 主会话有已开始轮次；从 Start 页点击 Side chat | 新侧聊 tab 打开；标题为 `Side chat` | 看 tab 标题/`sessions.list` |
| P-F1-02 | 同上，连续创建第 2 个 | 第 2 个标题为 `Side chat 2`，第 1 个保持 `Side chat` | tab 标题/列表 |
| P-F1-03 | 连续创建第 3 个 | 标题为 `Side chat 3` | 同上 |
| P-F1-04 | 在另一个主会话创建侧聊 | 从 `Side chat` 重新开始，互不影响 | 两个父会话分别验证 |
| P-F1-05 | 在某个侧聊输入第一条用户消息并发送 | 标题自动变为根据内容生成的标题（provider 输出）；不再显示 `Side chat` | 等 provider 完成，检查标题 |
| P-F1-06 | 继续在同一侧聊发多条消息 | 不重复触发生成；标题保持稳定 | 观察 LLM 调用/标题 |
| P-F1-07 | 对侧聊手动重命名后再发消息 | 保持用户标题，不被自动覆盖 | 手动改名后发消息 |
| P-F1-08 | provider 不可用/调用失败 | 保留默认标题或 deterministic fallback；不出现异常循环/崩溃 | 断开模型/模拟失败 |
| P-F1-09 | 页面刷新后创建下一个侧聊 | 默认标题 tab 保留原编号；无法从标题得知序号的 content tab 补最小空号 | 刷新后观察 |
| P-F1-10 | 关闭 `Side chat 2` 的 tab 后再创建 | 新侧聊复用 `Side chat 2`，不跳号 | 关闭 tab 后创建 |
| P-F1-15 | 打开 1、2、3、4 后关闭 2 再创建 | 新侧聊取最小空号 `Side chat 2` | 关闭中间 tab 后创建 |
| P-F1-11 | 两个数字侧聊 tab 可见 | tab 宽度足够完整显示 `Side chat 10` 这类两位序号，不被 close 控件截断 | 视觉检查 |
| P-F1-12 | 先创建 `Side chat`、`Side chat 2`；第 1 个发消息产生内容并自动改名 | 再创建时已有内容的 side chat 仍占号，新侧聊为 `Side chat 3` | 发消息后创建 |
| P-F1-13 | 打开侧聊后立刻输入首条消息（早于默认标题 rename） | 自动标题仍生效，标题从 `Side chat` 变为生成标题 | 打开后立即发消息 |
| P-F1-14 | 内容侧聊的自动标题尚未落地、标题仍为默认 | 新建侧聊不会得到同名默认标题，序号继续向后 | 快速连续创建 |

### P-F2 快捷键与卡片提示

| ID | 前置/步骤 | 期望 | 验证方式 |
|---|---|---|---|
| P-F2-01 | macOS Web/Desktop 主会话按 `Command+;` | 从当前主会话创建侧聊；不产生输入字符/不丢草稿 | 键盘操作 |
| P-F2-02 | 焦点在输入框内按 `Command+;` | 仍创建侧聊；草稿保留，不插入 `;` | 先输入草稿再按 |
| P-F2-03 | 打开 Start 页观察 Side chat 卡片 | 卡片右侧显示快捷键 keycap；样式与 Workspace files / New terminal 一致（尺寸/颜色/gap/字体） | 视觉对比、DOM 检查 |
| P-F2-04 | 打开键盘参考 | 出现只读的 “New side chat” fixed action，显示 `⌘ ;` / `Ctrl ;`，不可编辑 | 键盘参考页 |
| P-F2-05 | 打开模态对话框/焦点在终端中按快捷键 | 不被误触发；遵循 regions/modals | 打开 dialog 后按 |
| P-F2-06 | 官方 sidechat 插件未启用 | 卡片不出现/快捷键不崩溃；不产生幽灵侧聊 | 禁用官方插件后验证 |
| P-F2-07 | Windows/Linux Web 按 `Ctrl+;` | 创建侧聊；卡片与键盘参考显示 `Ctrl ;` | 平台验证 |
| P-F2-08 | 新开一个空白会话（无已开始 turn）按 `Command+;` | 不创建侧聊、不弹错误；快捷键为 pass；发送第一条消息后再按可创建 | 空白会话验证 |

### P-F3 类型清理

| ID | 步骤 | 期望 | 验证方式 |
|---|---|---|---|
| P-F3-01 | `grep -n "interface .*Service\|type .*Service" src/client/context.ts` | 无手写服务形状（仅允许官方类型别名） | grep |
| P-F3-02 | `rm -rf types && pnpm run typecheck` | 自动生成后通过 | 命令 |
| P-F3-03 | `pnpm run check:types` | types/ 与配置生成一致 | 命令 |
| P-F3-04 | `git status --short` | `types/` 不出现（被 gitignore） | git |

### P-F4 选中文字 Ask sidechat

| ID | 前置/步骤 | 期望 | 验证方式 |
|---|---|---|---|
| P-F4-01 | 在主会话选中一段文字 | 浮层是单个 pill：「Quote text | Ask in side chat」，Quote 在前、竖线分割 | 手选后观察 |
| P-F4-02 | 点 Quote text | 选中文字进入当前输入框引用块；行为与官方一致 | 点击后检查输入框 |
| P-F4-02b | 在 side chat 内选中文字 | 只有 Quote text，没有 Ask in side chat | 侧聊中选中后观察 |
| P-F4-03 | 没有 active sidechat 时点 Ask in side chat | 新侧聊 tab 打开；新侧聊输入框出现选中的引用块；源会话输入框不变；不自动发送 | 点击后检查 |
| P-F4-03b | 已有 active sidechat 时点 Ask in side chat | 不新建侧聊；选中文字直接进入该 active 侧聊输入框 | 切换到一个 sidechat 后点击 |
| P-F4-04 | Ask 后连续输入并发送 | 引用随第一条消息发出；标题/编号仍按 F1 规则 | 发送后检查 |
| P-F4-05 | 新侧聊 tab 还未加载完就检查输入框 | 引用最终写入，不丢失 | 观察加载完成后 |

### P-F8 官方插件安装引导

| ID | 前置/步骤 | 期望 | 验证方式 |
|---|---|---|---|
| P-F8-01 | 未安装官方 side chat 插件，打开 Start 页 | Side chat 卡片仍显示，文案变为安装引导，tab 上不显示快捷键 | 禁用/移除官方插件后观察 |
| P-F8-02 | 点击安装引导 | 用户点击后才调用 plugin-manager；安装/启用后出现绿色成功 toast | 点击并观察网络/toast |
| P-F8-03 | 官方插件已安装但未启用 | 不重复安装；调用 setBundleEnabled 后卡片恢复普通入口 | 禁用官方 bundle 后点击 |
| P-F8-03b | 官方插件已安装且已启用，但 Remote 未激活 | 不重复安装；4.5s 后显示激活超时/重启提示，卡片恢复可重试 | 禁用官方 bundle 的 row 后点击 |
| P-F8-04 | 安装失败/无 pluginManager Remote/版本不匹配 | 卡片显示失败文案和重试入口；toast 说明原因 | 模拟失败 |
| P-F8-05 | 安装/卸载官方插件后不刷新页面 | 卡片自动在入口与安装引导之间切换 | 插件管理器切换后观察 |
| P-F8-06 | 官方缺失时首次进入页面 | 顶部出现一次带安装操作的非阻塞提示 | 新会话观察 |
| P-F8-07 | 插件页查看官方 Side chat | 显示 catalog 对应版本、已安装版本、状态；不一致时可更新/启用 | 打开插件页 |
| P-F8-08 | 行为偏好入口 | 只出现在 Settings → General → Interaction，不在插件页重复 | 检查插件页 |

### P-F5/P-F6/P-F7 设置、失败反馈与持久化

| ID | 前置/步骤 | 期望 | 验证方式 |
|---|---|---|---|
| P-F5-01 | 打开 Settings → General | Interaction 分组末尾出现「侧聊扩展」设置项，两个开关为右侧 switch 样式 | 打开 General 检查 |
| P-F5-02 | 关闭 Ask in side chat 开关 | 选中文字的浮层不再显示 Ask，仅保留 Quote text | 切开关后选中文字 |
| P-F5-03 | 关闭「复用 active 侧聊」 | 即使右侧栏 active 一个 sidechat，Ask 仍新建侧聊 | 切开关后验证 |
| P-F5-04 | 修改设置后刷新页面 | 开关值保持 | 刷新后检查 |
| P-F6-01 | 在无 started turn 的主会话点 Side chat 卡片 | 底部出现创建失败 toast，自动消失 | 空白会话验证 |
| P-F6-02 | Ask 后引用写入失败或 fork 失败 | 出现 Ask 失败 toast，不崩溃 | 模拟失败 |
| P-F7-01 | 打开 1、2、3、4 后关闭 2，刷新页面再创建 | 新侧聊为 `Side chat 2` | 刷新后创建 |
| P-F7-02 | 刷新前已有的内容/自动改名 sidechat 仍计入账本 | 新侧聊继续使用最小空号 | 发消息后刷新创建 |

## 4. 反向用例（Negative，按危险等级从高到低）

### S1 危险级（必须全部通过）

| ID | 场景/步骤 | 期望 | 验证方式 |
|---|---|---|---|
| **N-S1-01** | 主会话存在用户手动标题；创建侧聊并触发自动标题流程 | **主会话标题绝不被修改**；自动刷新只作用于 `origin==='side'` 且标题仍为默认 pattern 的子会话 | 检查主会话标题事件/日志 |
| **N-S1-02** | 官方 `/side` 创建的侧聊（标题为 `源标题 (1)`）发消息 | 不触发本插件的自动刷新，不覆盖官方标题 | 对比官方侧聊标题 |
| **N-S1-03** | 默认标题侧聊的第 1 条消息后，重复触发/多条消息 | 自动刷新最多一次；无 LLM 调用循环/无限 rename | 观察 LLM 调用计数与日志 |
| **N-S1-04** | 输入框有草稿时按 `Command+;`；在终端/输入框/模态中按键 | 字符不丢失、不插入 `;`、不阻止其他快捷键；仅目标组合被 consume | 手工 + DOM 事件断言 |
| **N-S1-05** | 在官方插件拒绝的源（subagent / side / 无已开始 turn）创建 | 不产生幽灵侧聊；明确失败提示；不重试风暴 | 从这些会话触发命令/快捷键 |
| **N-S1-06** | provider 返回空标题/异常/超时 | 自动刷新失败被隔离；保留默认/fallback；不崩溃、不覆盖用户标题 | 模拟 provider 异常 |

### S2 核心功能级

| ID | 场景/步骤 | 期望 | 验证方式 |
|---|---|---|---|
| **N-S2-01** | 连续快速点击卡片/连续按快捷键两次 | 两个侧聊都成功创建，标题分别为 `Side chat` / `Side chat 2`（或明确串行化），不出现重复编号/丢失 | 并发操作 |
| **N-S2-02** | `sidechat.fork` 返回失败（无 turn/权限等） | 不打开 tab、不 rename、不创建默认标题；错误可见 | Mock Remote/真实拒绝 |
| **N-S2-03** | fork 成功但 `session.rename` 失败 | 侧聊仍可打开；标题不出现 `undefined`；记录 warning；编号不破坏后续创建 | 模拟 rename 失败 |
| **N-S2-04** | 命令菜单执行时没有 mounted session | 不崩溃、不创建侧聊；明确不可用/提示 | 无会话页 |
| **N-S2-05** | 快捷键在无会话/空白会话触发 | 不创建、不报错到全局；blank Session 为 pass；有内容后才 handled | 空白会话 |
| **N-S2-06** | fixed 快捷键与已注册 fixed/editable binding 冲突 | 注册失败被捕获并记录；插件不崩溃；快捷键不误触发；其余功能可用 | 模拟冲突 |
| **N-S2-07** | 在 blank/subagent/side 会话选中文字，或只是空选择 | 不出现 Ask sidechat 浮层；不创建侧聊 | 对应会话验证 |
| **N-S2-08** | Ask 时官方 fork 被拒绝（且没有可复用的 active sidechat） | 不打开侧聊；记录 warning；Quote 仍可用；源会话不受影响 | 模拟拒绝 |
| **N-S2-09** | active tab 是 guide/files 等非 sidechat，或 sidechat contentId 无法解析 | 视为没有 active sidechat，走新建路径；不崩溃 | 切换 active tab 验证 |
| **N-S2-10** | Host settings namespace 不可用 | 设置页显示不可用提示；Ask/创建仍可用；不谎报保存 | 禁用 settings Remote |
| **N-S2-11** | 设置写入 revision 冲突 | 页面显示保存失败并重新读取；不覆盖他人修改 | 构造 revision 冲突 |
| **N-S2-12** | fork/引用失败 | 显示 toast；不产生幽灵侧聊；批量重试不风暴 | 模拟失败 |
| **N-S2-13** | 官方插件缺失时未点击安装 | 不产生任何安装请求；卡片保持引导态 | 观察插件管理器调用 |

### S3 边界级

| ID | 场景/步骤 | 期望 | 验证方式 |
|---|---|---|---|
| N-S3-01 | 已有 `Side chat`、`Side chat 2` 打开，重载页面后创建 | 编号为 `Side chat 3`；关闭的 tab 已释放 | 刷新后创建 |
| N-S3-02 | 打开中的侧聊发过消息（有内容）后创建新侧聊 | 有内容的 side chat 仍占号；新侧聊取下一个序号 | 发消息后创建 |
| N-S3-02b | 打开中的侧聊被用户改名为自定义标题后创建新侧聊 | 该 tab 仍占原序号；新侧聊补下一个最小空号 | 手工改名后创建 |
| N-S3-03 | 默认标题被用户改成 `Side chat` 后发消息 | 按 F1 规则不覆盖用户标题（user pin 优先） | 改名后发消息 |
| N-S3-04 | 快捷键注册被冲突捕获后卡片仍渲染 | 卡片正常渲染且不显示错误 keycap；后续改绑/重启可恢复 | 制造冲突 |
| N-S3-05 | fixed action 注册失败（重复 id/保留键冲突） | 注册被捕获；卡片仍正常渲染；快捷键不误触发；插件其他功能可用 | 模拟冲突 |
| N-S3-06 | 两个客户端/两个 tab 同时创建侧聊 | 不崩溃；编号可能重复但不产生错误标题；后续创建可用 | 双窗口 |
| N-S3-07 | 自动标题 provider 未配置/模型不可用 | fallback/默认标题；不阻塞侧聊使用 | 禁用 provider |
| N-S3-08 | 消息在 rename 完成前到达（极快输入） | 最终标题为用户消息后的自动标题，不被默认标题反向覆盖 | 限速/模拟 |
| N-S3-09 | `sessionTitle.refresh` 被宿主拒绝（非 live session 等） | 捕获日志，不影响会话/后续消息 | Mock host |
| N-S3-10 | Ask 后新侧聊子 Session 未按时 retain，或 composer 长时间非 plain | 引用写入重试；超时只记录 warning；不崩溃、不影响源会话 | 慢加载/模拟 |

### S4 体验级

| ID | 场景/步骤 | 期望 | 验证方式 |
|---|---|---|---|
| N-S4-01 | 非中英文 locale（ja/es/fr/de/ru/pt） | 命令/快捷键/错误文案 fallback 英文，不出现 key 原文 | 切语言 |
| N-S4-02 | 键盘参考页 | 命令 label、快捷键显示正确，无 `undefined`/空行 | 打开参考 |
| N-S4-03 | 自动标题过长 | 按官方标题长度限制截断，不破版 | 长标题会话 |
| N-S4-04 | 命令菜单无图标/图标错误 | 使用插件图标或官方 fallback，不崩溃 | 视觉检查 |
| N-S4-05 | `context.ts` 残留未使用类型 | lint/grep 无 `*Service` 手写形状；`noUnusedLocals` 通过 | 命令 |

## 5. 自动化测试映射

| 用例 | 建议测试 |
|---|---|
| P-F1-01~04、N-S2-01/06 | `tests/title.spec.ts`（编号、并发、冲突） |
| P-F1-05~08、N-S1-02/03/06、N-S3-07/08 | `tests/host.spec.ts`（fake sessionTitle：refresh 调用次数、过滤条件、用户 pin 跳过） |
| P-F2-01~07 | `tests/mount.spec.ts`（shortcut 注册/defaults/resolve）+ 手工 UI 验证 |
| N-S1-04、N-S2-06、N-S3-04/05 | `tests/mount.spec.ts`（fixed keydown 匹配、modal/region/blank 分支、注册冲突捕获、keycaps） |
| P-F3-01~04 | 静态检查脚本/CI（grep + `check:types`）；`types/index.d.ts` 由生成器产出 |
| P-F4-01~05、N-S2-07/08、N-S3-10 | `tests/mount.spec.ts`（interaction/slot 注册、Ask 后引用写入）+ 手工 UI 验证 |
| P-F5-01~04、N-S2-10/11 | `tests/settings.spec.ts`（describe 投影、mutate、namespace unavailable）+ 手工 General 页验证 |
| P-F6/F7、N-S2-12 | `tests/sidechat.spec.ts`（Host 账本写入）+ 手工刷新验证 |
| P-F8-01~04 | `tests/install-official.spec.ts`（安装、启用、无 Remote、已可用）+ 手工验证 |

手工验收需在 Web + Desktop（macOS 优先）各跑一遍 P-F1/P-F2 主路径与 S1 用例。

## 6. 放行标准

- S1、S2 用例 **100% 通过**；
- S3 用例全部执行，失败项必须有明确降级说明与记录；
- S4 不阻塞交付但需在发布说明中列出；
- `typecheck` / `test` / `build` / `check:types` 全绿；
- 文档（README/需求/验收）与实现一致。
