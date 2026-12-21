# HTML- 互动科学实验

这是 `Albert-Huo/HTML-` 的公开互动科学实验内容仓库，主要存放可直接发布的单文件实验 HTML、共享实验通信脚本及官方站点的 `CNAME`。实验馆 App 由独立的 [`Science-Lab`](https://github.com/Albert-Huo/Science-Lab) 仓库维护。

发布站点：

- https://html.xingnian.net.cn/
- https://github.com/Albert-Huo/HTML-

## 实验发布与分享

- 官方内容站使用 GitHub Pages，从本仓库 `main` 分支发布实验。
- 独立对外展示入口由 Cloudflare Pages 从同一 `main` 分支自动构建，只发布批准的实验目录和所需资源。展示版会处理官方域名引用，便于通过实验馆的分享菜单生成隐藏官方域名的独立实验链接。
- 实验馆可以选择独立展示链接或包含完整目录和 AI 助手的官方实验馆链接。

实验修改后提交到 `main`，两个内容入口分别自动构建发布。新增、移除或改名实验时，还需更新 Science-Lab 的实验清单与目录发布状态。具体流程见 [实验馆内容更新与部署说明](https://github.com/Albert-Huo/Science-Lab/blob/main/docs/aliyun-deploy.md)。

## AI 助手与发布验收

初中物理实验通过 `experiment-ai-state.v1.js` 上报当前模式、关卡、任务、提示和已明确标注的可见文字观察信息。当前 78 个初中物理实验均已接入，任务卡配置用于生成结构化 AI 实验资料。

维护或新增实验时，保留唯一的状态接收脚本引用、`data-middle-task-config` 任务定义及有明确含义的文字读数，按照 [AI 状态快照协议](https://github.com/Albert-Huo/Science-Lab/blob/main/docs/ai-live-state.md) 检查实时状态。实验页面发布后，实验馆的 AI 资料定时任务每五分钟检查清单、发布提交与生成器版本并同步有效资料。

`Check AI experiment contract` 工作流自动校验初中实验的状态接入、任务配置、读数协议和 AI 资料构建。发布前应同时核验代表性真实操作及读数与屏幕的对应关系。

## 版权与使用

本仓库使用自定义的非商业教育使用许可，详见 [LICENSE](LICENSE)。

简要说明：

- 允许个人学习、课堂教学、非商业教育用途的查看、复制、修改和分享。
- 公开使用或改编时必须保留署名、项目链接和修改说明。
- 商业使用、付费课程/产品打包、收费平台分发、再授权或销售，必须先获得作者书面许可。
- 第三方库、字体、图片、教材、课程标准、实验目录等不由本仓库重新授权，需遵守其原始权利人的许可。

推荐署名：

```text
本页面/项目基于 Albert-Huo 的互动科学实验项目改编：
https://github.com/Albert-Huo/HTML-

原作者：Albert-Huo
许可：Custom Non-Commercial Educational Use License
修改说明：[说明你修改了什么]
```

English attribution:

```text
Based on the interactive science experiments by Albert-Huo:
https://github.com/Albert-Huo/HTML-

Original author: Albert-Huo
License: Custom Non-Commercial Educational Use License
Changes: [describe your modifications]
```

## 第三方内容

部分页面会通过 CDN 或外部链接使用第三方库、字体、图片或公共资源。已知项目见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

教材、实验目录和课程内容引用仅用于教学对齐和来源说明，不表示这些原始材料被纳入本仓库许可。
