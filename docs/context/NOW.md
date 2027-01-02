# 当前状态

本文件只写现状。新进展先写进“近期记录”，由用户定期手动触发整理：并入“进度”总结，原文移入 `docs/archive/NOW-<日期>.md`。提交及远程同步状态以 Git 为准。

## 进度

- 项目已初始化（2026-11-11）：Vite + React + TypeScript 骨架，接入 HeroUI v3、Tailwind CSS v4、Lucide、Motion，配置 oxlint、Prettier 与 `@/` 路径别名；协作文档按 LCML 规范建立，见 [AGENTS](../../AGENTS.md#资料位置)。Git 远程仓库为 `https://github.com/LRCZCM/lrcz.git`（`main` 分支）。
- 主页已按设计稿方案 A 完成，用户已验收：标志加“来日创造”、LRCZ、邮箱按钮、“产品”下拉按钮（LCML、插件），页脚版权、邮箱与 ICP 备案号；颜色模式跟随系统，适配手机；所有页面滚到底先停在页脚上方。设计稿原文在 `.local/drafts/`。
- LCML 产品页 `/lcml` 已按设计稿方案 A 完成，用户已验收：首屏与下载按钮（GitHub 直接下载与 gh-proxy 国内加速）、启动器界面复原动画（七章）、功能卡片、更新日志（打开页面时读取 LCML-release 的 CHANGELOG.md）、下载与反馈入口。
- LCML 使用手册 `/lcml/manual` 已完成（待用户验收）：构建时从 LCML-release 的 `docs/manual/` 下载、随网站发布；左侧分组导航、右侧本页目录、全文搜索、手机端抽屉、截图看大图。手册组件在 `src/components/manual/`，与插件手册共用。
- 插件页已完成，用户已实测：列表 `/plugins`（设计稿 C，分类、搜索、版本标签），详情即插件使用手册 `/plugins/<插件>`（与 LCML 手册同一套组件），顶栏“下载”直接下载 Jenkins 最新成功构建的 jar，标签后“历史版本”链到 Jenkins 构建列表。插件信息与手册在构建时从私有仓库 LcPlugins 读取（令牌 `GITHUB_TOKEN`）；版本号与下载地址打开页面时经本站 `/api/plugins/<插件名>.json` 动态读取，插件更新后不必重新部署网站。图标：插件板块“补齐”、LcInputLib“手势轨迹”、工具皮带“橙色像素皮带”。
- 部署在自有国内服务器（1Panel + OpenResty），由同机 Jenkins 任务 `lrcz-website` 自动构建部署，流程与换服务器步骤见 [DEPLOY](DEPLOY.md)。插件由同一服务器上的 Jenkins 自动构建分发，见 [DECISIONS 的插件分发](DECISIONS.md#插件分发jenkins)。整理前的逐条记录见 [NOW-2026-11-18](../archive/NOW-2026-11-18.md)。

## 待人工验证

- LCML 使用手册：真机手机（360–390px）上的排版与抽屉；Safari 中从别的章节点带 `#小节` 的链接后，截图加载完落点是否还准（Safari 不支持滚动锚定，自动化只测了 Edge）。
- 插件页真机手机宽度：顶栏下载按钮不被挤掉、标签行正常换行（无界面截图在窄宽度下失真，未能自动检查）。
- 滚轮停在页脚上方：真实触控板惯性下的手感，Firefox、Safari 与 Mac 上的效果。

## 待定事项

- 更新日志的读取方式：现为打开页面时同时从 GitHub 与 gh-proxy 代理读取（都失败提示重试）；备选为打包网站时读取一次写进页面（国内打开更快、不依赖访客网络，但 LCML 每次发版后要重新部署网站），待用户定。
- 加速下载的版本号取自更新日志：若 CHANGELOG 已写新版本而发行版尚未发布，两个下载按钮都会指向不存在的文件，发版顺序需注意（建议先发布再更新 CHANGELOG）。
- JS 包约 980KB，超过构建的 500KB 提示线；建议把 `/lcml`、手册与插件页改为按需加载，待用户定。
- 使用手册的分组：LCML 的 README 目录现为平铺列表，网页用代码里的默认分组；建议在 README 目录中用 `### 分组名` 写明，以后只改 README。待用户定。
- 全局状态管理（建议先用 React 自带，复杂后再定）、请求方式（建议 `fetch` 封装在 `src/api/`，需要缓存时再考虑 TanStack Query）。
- 国际化：是否需要多语言。
- 主题定制（品牌色、字体）与深色模式切换方式。
- 测试框架（建议首次需要时引入 Vitest）。

## 近期记录

- 2026-12-23：LCML 演示改用启动器同款 skinview3d 和原始皮肤贴图，替换 CSS 拼接模型。按用户要求跳过本轮测试。
- 2026-12-23：LCML 产品页演示新增账号切换章节，头像和立体人物随账号与皮肤联动。同步调整 WebView 布局、皮肤抽屉滚动和结束游戏确认动画，已通过本地预览验收。
- 2026-12-21：对照真实启动器前端服务截图与代码，再把演示动画的液态玻璃质感对齐：底部栏改为导航轨/账号芯片/启动按钮三个独立玻璃胶囊，面板与卡片加渐变描边和内高光，设置与侧栏选中态改主题色淡染，下载分类图标改彩色方块，皮肤页宽臂/纤细胶囊浮到人物头顶。
- 2026-12-21：LCML 产品页演示动画对齐现行 Web 界面：底部导航改为纯文字七项（含“联机”）、选中胶囊改为浅色透镜；默认背景由三张壁纸改为动态环境光（图片背景保留一章内切换）、“原野/暮色/夜幕”预设改为颜色模式（浅/深）+ 系统主题色板 + 背景三选；离线账号对话框 UUID 收进“高级选项”；实例页签去掉计数、下载页“任务”归入“我的”分组；删去演示下方“基于 JavaFX 开发”说明。
- 2026-11-17：重测服务器网络，`github.com` 与 `api.github.com` 的 HTTPS 已可直连，只有 `raw.githubusercontent.com` 仍不通；npm 官方源与 npmmirror 可用，Docker Hub 直连不通（已配镜像）。网站自动部署方案见待定事项，待用户定。
- 2026-11-17：网站自动部署按 Jenkins 方案实施（用户确认，部署前跑完整 `npm run check`）。`vite.config.ts` 改为经 `api.github.com` 读文件；新增 `Jenkinsfile`；服务器 Jenkins 装 Node 24（`$JENKINS_HOME/tools/node-24`），新建任务 `lrcz-website`（复用凭据 `github-lcplugins` 作 `GITHUB_TOKEN`），部署经 `docker cp` 到 OpenResty 容器，上一版留 `index.prev`。已在服务器按同样步骤试构建、试部署成功；待推送 Jenkinsfile 与配置 Webhook 后实测自动触发，测过再写入 DECISIONS“部署”。
- 2026-11-18：服务器上 git 走 HTTPS 连 github.com 会卡住，网站任务改用 SSH 拉取。按用户要求，Jenkins 拉取全部仓库（lrcz、LCML-release、LcPlugins 及两个插件任务）统一用 LRCZCM 账号的 SSH 密钥（凭据 `github-lrczcm-ssh`，取自服务器 `/root/.ssh/id_ed25519`），删除原 LcPlugins 部署密钥凭据 `github-lcplugins-ssh`；插件任务配置改前备份为 `config.xml.bak-20261118`。插件列表每行加“下载最新版”“历史版本”按钮。
- 2026-11-18：用户实测通过：自动部署（lrcz 与手册仓库推送均自动构建部署）、插件列表的下载与历史版本按钮。部署流程、涉及仓库与换服务器步骤写入 [DEPLOY](DEPLOY.md)，DECISIONS“部署”“插件分发”同步更新。
- 2026-11-18：插件版本号改为“主版本.构建编号”（如 `1.37`，用户定，规则见 LcPlugins 的 DECISIONS“版本号与自动构建”）。官网构建时与打开页面时改读 Jenkins 构建名称 `displayName`；服务器伪静态的 `/api/plugins/` 转发同步加上 `displayName`（备份 `www.lrcz.com.conf.bak-20261118b`）；过渡期曾同时返回 `number`，新站上线后已去掉。插件任务首次按新格式构建需手动触发（Jenkins 判断改动用上次构建记下的拉取配置，旧配置的密钥已删），已触发：LcInputLib `1.5`、LcToolBelt `1.3`。
- 2026-11-19：没有 Jenkins 任务或成功构建的插件不再让网站构建失败：构建时 Jenkins 返回 404 即视为暂无版本，列表与手册照常显示，隐藏版本标签、下载与历史版本；打开页面时动态读取失败也同样隐藏（本站 `/api/plugins/` 对不存在的任务返回首页 HTML，解析失败后按无版本处理）。验证：`npm run check` 通过；未在浏览器中验证无版本插件的显示。
- 2026-11-19：`plugin.json` 加必填开关 `download_plugin`（true 才读 Jenkins 并显示版本、下载、历史版本）与 `manual_hidden`（true 时不进列表、手册打不开、手册文件不发布）；LcPlugins 三个插件已加上（LcInputLib、LcToolBelt 允许下载，LcValleyCore 暂不允许，均不隐藏）。手册表格优化：表头不换行、长文字单元格至少约 14 字宽、代码只在空格处换行。验证：类型检查、oxlint、Prettier 通过；临时改读本机 LcPlugins 的 `plugin.json` 后生产构建通过，打包数据中 LcValleyCore 无版本与下载，临时设为隐藏时它不在打包数据与 `dist/plugins-manual/` 中；无界面 Edge 截图检查插件列表与四季谷核心“命令与权限”“配置”的表格（1440 与 1100 宽）。须先推送 LcPlugins 再推送网站，否则网站构建会因缺字段失败。
- 2026-12-04：LCML 产品页调整了 GitHub、使用手册和 QQ 群入口（见 [设计](DESIGN.md#lcml-产品页)），并加入[累计安装包下载统计](DECISIONS.md#lcml-下载统计)。分页、筛选、直连回退测试通过，本机实测加速节点返回 1,493 次。浏览器布局和 QQ 唤起尚未实测。
- 2026-12-27：服务器页新增[玩家指南](../../public/server-guide/README.md)入口，路由 `/server/guide/:chapter?`。16 章 Markdown、游戏截图和配方素材随网站发布。配方由 [recipes.ts](../../src/pages/server/recipes.ts) 记录，更新服包或合成规则时同步核对。待普通玩家进服复核实际操作和模型图标。
- 2027-01-02：玩家指南新增 16 章[末地攻略](../../public/server-guide/end.md)，涵盖远征、探索、种植与合成。铁锻造锤和四种留种配方支持查看材料图标。
