# GKD 订阅仓库说明

基于 gkd-kit/subscription-template 的个人 GKD 订阅。源码在 `src/`，产物 `dist/` 由 CI 构建并提交，**不要手改 `dist/` 下任何文件**。

## 命令

- 依赖：`pnpm install`（node>=22，选择器的 Java/Kotlin 正则校验依赖 WasmGc；devEngines 声明 node 26 / pnpm 11）
- 校验：`pnpm run check`（tsc --noEmit + checkSubscription）
- 构建：`pnpm run build`（本地一般不跑，构建交给 CI；跑它会改写 dist 与订阅版本号）

## CI 契约（改 workflow 前必读）

- `check_fix_push.yml`：任意分支 push 后自动 check/format/lint，有修正则回推一条 `chore(actions): check_format_lint` 提交。
- `build_release.yml`：push main 或手动 Run workflow 触发构建；dist 有变化才提交 `chore: vN` 并打 tag + Release，无变化则静默结束。订阅版本由 `updateDist` 对 dist 旧版本 +1 得出；`package.json` 的 version 是 npm 包版本，与订阅版本无关。
- 两个 bot 都会向 main 回推提交：**本地 commit 后、push 前先 `git pull --rebase`**，否则容易撞 non-fast-forward。
- prettier/eslint 均忽略 `dist/`（`.prettierignore` / eslint.config.ts），bot 提交不会互相触发格式化循环；`concurrency: build_release` 保证构建串行，改触发条件时不要删。

## 写规则

- 订阅详情 `src/subscription.ts`（id 不可改，改了等于换订阅）；全局规则 `src/globalGroups.ts`；分类 `src/categories.ts`；应用规则 `src/apps/<应用包名>.ts`。
- 每条规则尽量带 `snapshotUrls`（快照分享链接），方便日后对着快照调选择器。
- 字段注释见 <https://gkd.li/api>。

## 提交惯例

英文 conventional 风格短句：`feat: ...` / `fix: ...` / `chore: ...`；`chore: vN` 保留给 CI 构建提交，人工提交不要用。
