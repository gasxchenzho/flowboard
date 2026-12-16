# Flowboard

一个用 React 19 + TypeScript + Vite 写的看板应用，带完整的 CI/CD。

**在线地址：** https://gasxchenzho.github.io/flowboard/

## 功能

- 三列看板（待办 / 进行中 / 已完成），支持原生拖拽排序，也可以用卡片上的 ← → 按钮移动（键盘可用）
- 快速添加语法：`修复登录 #bug #auth !high`（`#标签`，`!low` / `!medium` / `!high` 或 `!1`–`!3`）
- 搜索、按优先级 / 标签筛选
- 弹窗编辑任务（Esc 关闭）、删除、一键清空已完成
- 统计页：完成率、未完成高优先级、平均交付时长、近 7 天完成柱状图（SVG）
- 数据和亮 / 暗主题保存在 localStorage（zustand persist）
- HashRouter，适合部署在 GitHub Pages 的子路径下

## 本地开发

```bash
npm ci
npm run dev          # 开发服务器
npm run test         # 单元 / 组件测试（Vitest + Testing Library）
npm run coverage     # 带覆盖率门槛（行 70%）
npm run e2e          # Playwright 端到端测试（首次先 npx playwright install chromium）
npm run lint && npm run typecheck && npm run format:check
```

## CI/CD

| 工作流                          | 触发                   | 内容                                                                                                                        |
| ------------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/ci.yml`      | push 到 main、PR、手动 | `quality`（Prettier、ESLint、tsc、Vitest+覆盖率）→ 并行 `e2e`（Playwright）和 `build` → 仅 main 上 `deploy` 到 GitHub Pages |
| `.github/workflows/release.yml` | 推送 `v*` tag          | 测试、构建，打包 `dist` 作为附件发布 GitHub Release                                                                         |
| `.github/dependabot.yml`        | 每周 / 每月            | npm 依赖和 Actions 版本更新                                                                                                 |

发布一个版本：

```bash
git tag v0.1.0 && git push origin v0.1.0
```

## 目录

```
src/
  lib/         纯函数：快速添加解析、筛选、统计（100% 单测）
  store/       zustand 状态（任务、主题）
  components/  看板列、卡片、弹窗、筛选栏、柱状图
  pages/       看板页、统计页
e2e/           Playwright 用例（含真实拖拽）
```
